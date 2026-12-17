# C:\Users\dxiau\sip-main\dev-py\tree_combine_files.py
from pathlib import Path
import re
import shlex
import sys

from get_project_tree import build_tree_lines, get_child_paths

IGNORED_DIRS = {
    ".git",
    "node_modules",
    ".next",
    "__pycache__",
    ".venv",
    "venv",
    ".turbo",
    ".vercel",
    "dist",
    "build",
}

OUTPUT_DIR = Path(r"C:\Users\dxiau\sip-main\dev-py\md-saved")
DEFAULT_PROJECT_ROOT = Path(r"C:\Users\dxiau\sip-main")

EXT_TO_LANG = {
    ".ts": "ts",
    ".tsx": "tsx",
    ".js": "js",
    ".jsx": "jsx",
    ".mjs": "mjs",
    ".cjs": "cjs",
    ".py": "py",
    ".json": "json",
    ".css": "css",
    ".scss": "scss",
    ".md": "md",
    ".sql": "sql",
    ".yaml": "yaml",
    ".yml": "yml",
    ".toml": "toml",
    ".html": "html",
    ".xml": "xml",
    ".sh": "bash",
    ".ps1": "powershell",
    ".env": "dotenv",
    ".txt": "text",
}


def collect_project_files(root_dir: Path) -> list[Path]:
    files: list[Path] = []
    for path in sorted(root_dir.rglob("*"), key=lambda p: p.as_posix().lower()):
        if any(part in IGNORED_DIRS for part in path.relative_to(root_dir).parts):
            continue
        if path.is_file():
            files.append(path.resolve())
    return files


def split_user_paste(raw_input: str) -> list[str]:
    """Split a single paste containing multiple file paths or names (space, comma, semicolon, or newline)."""
    text = raw_input.strip()
    if not text:
        return []

    normalized = re.sub(r"[\r\n,;]+", " ", text).strip()
    if not normalized:
        return []

    try:
        tokens = shlex.split(normalized, posix=False)
    except ValueError:
        tokens = normalized.split()

    cleaned: list[str] = []
    for tok in tokens:
        item = tok.strip().strip('"').strip("'")
        if item:
            cleaned.append(item)
    return cleaned


def read_multiline_files_input() -> str:
    """Read multi-line or single-line pasted file paths/names until a blank line or EOF."""
    print("Paste one or more file paths or file names (press Enter on a blank line when done).")
    first_line = sys.stdin.readline()
    if not first_line:
        return ""
    first_stripped = first_line.rstrip("\r\n")
    if not first_stripped.strip():
        return ""

    if not sys.stdin.isatty():
        rest = sys.stdin.read()
        return first_stripped + "\n" + rest

    lines = [first_stripped]
    while True:
        try:
            import msvcrt
            has_buffered = bool(msvcrt.kbhit())
        except ImportError:
            has_buffered = False

        if not has_buffered:
            next_line = input("(paste more files or press Enter to continue): ")
            if not next_line.strip():
                break
            lines.append(next_line)
        else:
            next_line = sys.stdin.readline()
            if not next_line:
                break
            if not next_line.strip():
                break
            lines.append(next_line.rstrip("\r\n"))

    return "\n".join(lines)


def _rank_match(query_lower: str, f_path: Path, s_root: Path) -> tuple[int, str]:
    try:
        rel_posix = f_path.relative_to(s_root).as_posix()
    except ValueError:
        rel_posix = f_path.as_posix()

    rel_lower = rel_posix.lower()
    if rel_lower == query_lower:
        return (0, rel_lower)
    if rel_lower.endswith("/" + query_lower):
        return (1, rel_lower)
    if f_path.name.lower() == query_lower:
        return (2, rel_lower)
    if f_path.stem.lower() == query_lower:
        return (3, rel_lower)
    if query_lower in rel_lower:
        return (4, rel_lower)
    return (5, rel_lower)


def resolve_single_entry(entry: str, search_roots: list[Path], cached_trees: dict[Path, list[Path]]) -> Path | None:
    direct_path = Path(entry).expanduser()
    if direct_path.is_absolute():
        resolved = direct_path.resolve()
        if resolved.exists() and resolved.is_file():
            return resolved
        print(f"Warning: File not found -> {resolved}")
        return None

    matches: list[tuple[Path, Path]] = []

    if ("/" in entry) or ("\\" in entry):
        norm_query = entry.replace("\\", "/").lstrip("./").lower()
        for s_root in search_roots:
            candidate_direct = (s_root / direct_path).resolve()
            if candidate_direct.exists() and candidate_direct.is_file():
                return candidate_direct

            if s_root not in cached_trees:
                cached_trees[s_root] = collect_project_files(s_root)

            for f_path in cached_trees[s_root]:
                rel_lower = f_path.relative_to(s_root).as_posix().lower()
                if rel_lower == norm_query or rel_lower.endswith("/" + norm_query):
                    matches.append((f_path, s_root))
    else:
        query_lower = entry.lower()
        for s_root in search_roots:
            if s_root not in cached_trees:
                cached_trees[s_root] = collect_project_files(s_root)
            for f_path in cached_trees[s_root]:
                if f_path.name.lower() == query_lower or f_path.stem.lower() == query_lower:
                    matches.append((f_path, s_root))

    unique_matches: list[tuple[Path, Path]] = []
    seen: set[Path] = set()
    for f_path, s_root in matches:
        if f_path not in seen:
            seen.add(f_path)
            unique_matches.append((f_path, s_root))

    unique_matches.sort(key=lambda item: _rank_match(entry.replace("\\", "/").lower(), item[0], item[1]))

    if not unique_matches:
        print(f"Warning: No file found matching '{entry}' — skipping.")
        return None

    if len(unique_matches) == 1:
        chosen = unique_matches[0][0]
        print(f"Matched '{entry}' -> {chosen}")
        return chosen

    print(f"\nMultiple files match '{entry}':")
    for idx, (f_path, s_root) in enumerate(unique_matches, start=1):
        try:
            rel_display = f_path.relative_to(s_root).as_posix()
        except ValueError:
            rel_display = f_path.name
        print(f"  [{idx}] {rel_display}")
        print(f"      Path: {f_path}")

    choice_raw = input(f"Select file [1-{len(unique_matches)}] (or 's' to skip, Enter for [1]): ").strip().lower()
    if choice_raw == "s":
        print(f"Skipped '{entry}'.")
        return None
    if not choice_raw:
        chosen_idx = 1
    elif choice_raw.isdigit() and 1 <= int(choice_raw) <= len(unique_matches):
        chosen_idx = int(choice_raw)
    else:
        print(f"Warning: Invalid choice for '{entry}' — skipping.")
        return None

    chosen = unique_matches[chosen_idx - 1][0]
    print(f"Selected: {chosen}")
    return chosen


def detect_fence_lang(file_path: Path) -> str:
    ext = file_path.suffix.lower()
    if ext in EXT_TO_LANG:
        return EXT_TO_LANG[ext]
    if file_path.name.startswith(".env"):
        return "dotenv"
    return "text"


def read_file_content(file_path: Path) -> str:
    try:
        return file_path.read_text(encoding="utf-8", errors="replace")
    except OSError as exc:
        return f"/* Error reading file: {exc} */"


def build_output_path(raw_name: str, selected_files: list[Path]) -> Path:
    cleaned = raw_name.strip().strip('"').strip("'")
    if cleaned and (cleaned.lower().endswith(tuple(EXT_TO_LANG.keys())) or "/" in cleaned or "\\" in cleaned):
        p = Path(cleaned)
        if p.suffix.lower() != ".md":
            cleaned = f"{p.stem}-combined.md"
        else:
            cleaned = p.name

    if cleaned:
        if not cleaned.lower().endswith(".md"):
            cleaned = f"{cleaned}.md"
        safe_name = re.sub(r'[<>:"/\\|?*]+', "-", cleaned)
        return OUTPUT_DIR / safe_name

    stems = [re.sub(r"[^A-Za-z0-9_-]+", "-", f.stem).strip("-") or "file" for f in selected_files[:3]]
    suffix_tag = "-and-more" if len(selected_files) > 3 else ""
    return OUTPUT_DIR / f"combined-{'-'.join(stems)}{suffix_tag}.md"


def detect_project_root(target_path: Path) -> Path:
    """Walk up from a file/folder to find the project root (package.json / .git), falling back to DEFAULT_PROJECT_ROOT."""
    start_dir = target_path.parent if target_path.is_file() else target_path
    for current in [start_dir, *start_dir.parents]:
        if (current / "package.json").exists() or (current / ".git").exists():
            return current.resolve()
    if DEFAULT_PROJECT_ROOT.exists() and DEFAULT_PROJECT_ROOT.is_dir():
        return DEFAULT_PROJECT_ROOT.resolve()
    return start_dir.resolve()


def build_tree_section(tree_root: Path) -> list[str]:
    """Build full project tree section using get_project_tree.py helpers."""
    child_paths = get_child_paths(tree_root)
    tree_lines = [f"{tree_root.name}/", *build_tree_lines(tree_root, tree_root)]
    return [
        f"## Project Tree: `{tree_root.name}`",
        "",
        f"**Root Path:** `{tree_root}`",
        f"**Total Files in Tree:** {len(child_paths)}",
        "",
        "```text",
        *tree_lines,
        "```",
        "",
        "---",
        "",
    ]


def main() -> None:
    raw_files_input = read_multiline_files_input()
    raw_root_input = input("Project root directory (press Enter for default/cwd): ").strip().strip('"').strip("'")

    entries = split_user_paste(raw_files_input)
    if not entries:
        print("Error: No file paths or file names entered.")
        return

    search_roots: list[Path] = []
    explicit_root: Path | None = None
    if raw_root_input:
        candidate_root = Path(raw_root_input).expanduser().resolve()
        if candidate_root.exists() and candidate_root.is_file():
            detected = detect_project_root(candidate_root)
            print(f"Note: Root input was a file; using project root -> {detected}")
            candidate_root = detected
        if not candidate_root.exists() or not candidate_root.is_dir():
            print(f"Error: Project directory not found -> {candidate_root}")
            return
        explicit_root = candidate_root
        search_roots.append(candidate_root)
    else:
        cwd_resolved = Path.cwd().resolve()
        if cwd_resolved != Path(r"C:\Users\dxiau\sip-main\dev-py").resolve():
            search_roots.append(cwd_resolved)
        if DEFAULT_PROJECT_ROOT.exists() and DEFAULT_PROJECT_ROOT.is_dir():
            search_roots.append(DEFAULT_PROJECT_ROOT)
        if cwd_resolved not in search_roots:
            search_roots.append(cwd_resolved)

    cached_trees: dict[Path, list[Path]] = {}
    selected_files: list[Path] = []
    seen_selected: set[Path] = set()

    for entry in entries:
        resolved = resolve_single_entry(entry, search_roots, cached_trees)
        if resolved and resolved not in seen_selected:
            seen_selected.add(resolved)
            selected_files.append(resolved)

    if not selected_files:
        print("Error: No valid files resolved to combine.")
        return

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    custom_name = input("Output .md file name (press Enter for auto name): ")
    output_md = build_output_path(custom_name, selected_files)

    if explicit_root:
        base_root = explicit_root
    elif DEFAULT_PROJECT_ROOT.exists() and DEFAULT_PROJECT_ROOT.is_dir():
        base_root = DEFAULT_PROJECT_ROOT.resolve()
    else:
        base_root = detect_project_root(selected_files[0])

    lines: list[str] = [
        "# Combined Code Files",
        "",
        *build_tree_section(base_root),
        f"**Total Combined Files:** {len(selected_files)}",
        "",
        "## Included Files",
        "",
    ]

    for idx, f_path in enumerate(selected_files, start=1):
        try:
            display_path = f_path.relative_to(base_root).as_posix()
        except ValueError:
            display_path = str(f_path)
        lines.append(f"{idx}. `{display_path}` (`{f_path}`)")

    lines.append("")
    lines.append("---")
    lines.append("")

    for idx, f_path in enumerate(selected_files, start=1):
        try:
            display_path = f_path.relative_to(base_root).as_posix()
        except ValueError:
            display_path = str(f_path)

        lang = detect_fence_lang(f_path)
        content = read_file_content(f_path).rstrip("\r\n")

        lines.append(f"## {idx}. `{display_path}`")
        lines.append("")
        lines.append(f"**File Path:** `{f_path}`")
        lines.append("")
        lines.append(f"```{lang}")
        lines.append(content)
        lines.append("```")
        lines.append("")

    output_md.write_text("\n".join(lines), encoding="utf-8")
    print(f"\nSaved combined code to: {output_md}")


if __name__ == "__main__":
    main()