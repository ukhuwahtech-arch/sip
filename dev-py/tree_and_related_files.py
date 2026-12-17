# C:\Users\dxiau\dev-py-code\tree_and_related_files_3.py
from pathlib import Path
import re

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

OUTPUT_DIR = Path(r"C:\Users\dxiau\dev-py-code\md-saved")
DEFAULT_PROJECT_ROOT = Path(r"C:\Users\dxiau\sip-main")

CODE_EXTENSIONS = {
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".mjs",
    ".cjs",
    ".py",
    ".json",
    ".md",
    ".sql",
}

IMPORT_FROM_RE = re.compile(
    r"""(?:import|export)\s+(?:type\s+)?(?:[\w*\s{},$]+\s+from\s+)?["']([^"']+)["']""",
    re.MULTILINE,
)
REQUIRE_RE = re.compile(r"""require\(\s*["']([^"']+)["']\s*\)""")
PY_IMPORT_FROM_RE = re.compile(r"""^\s*from\s+([\w.]+)\s+import\s+""", re.MULTILINE)
PY_IMPORT_RE = re.compile(r"""^\s*import\s+([\w.,\s]+)""", re.MULTILINE)

NAMED_EXPORT_RE = re.compile(
    r"""^\s*export\s+(?:async\s+)?(?:function|const|let|var|class|interface|type|enum)\s+([A-Za-z_][A-Za-z0-9_]*)""",
    re.MULTILINE,
)
EXPORT_LIST_RE = re.compile(r"""^\s*export\s+(?:type\s+)?\{([^}]+)\}""", re.MULTILINE)
DEFAULT_EXPORT_RE = re.compile(r"""^\s*export\s+default\b""", re.MULTILINE)


def collect_project_files(root_dir: Path) -> list[Path]:
    files: list[Path] = []
    for path in sorted(root_dir.rglob("*"), key=lambda p: p.as_posix().lower()):
        if any(part in IGNORED_DIRS for part in path.relative_to(root_dir).parts):
            continue
        if path.is_file():
            files.append(path.resolve())
    return files


def get_child_paths(root_dir: Path) -> list[str]:
    file_paths: list[str] = []
    for path in sorted(root_dir.rglob("*"), key=lambda p: p.as_posix().lower()):
        if any(part in IGNORED_DIRS for part in path.relative_to(root_dir).parts):
            continue
        if path.is_file():
            file_paths.append(path.relative_to(root_dir).as_posix())
    return file_paths


def build_tree_lines(current_dir: Path, root_dir: Path, prefix: str = "") -> list[str]:
    entries = [
        entry
        for entry in current_dir.iterdir()
        if entry.name not in IGNORED_DIRS
    ]
    entries.sort(key=lambda e: (e.is_file(), e.name.lower()))

    lines: list[str] = []
    total = len(entries)
    for idx, entry in enumerate(entries):
        is_last = idx == total - 1
        connector = "└── " if is_last else "├── "
        display_name = f"{entry.name}/" if entry.is_dir() else entry.name
        lines.append(f"{prefix}{connector}{display_name}")

        if entry.is_dir():
            extension = "    " if is_last else "│   "
            lines.extend(build_tree_lines(entry, root_dir, prefix + extension))
    return lines


def build_tree_and_paths_lines(root_dir: Path) -> list[str]:
    file_paths = get_child_paths(root_dir)
    tree_lines = [f"{root_dir.name}/", *build_tree_lines(root_dir, root_dir)]

    lines: list[str] = [
        f"## 1. Project Tree & All File Paths: `{root_dir.name}`",
        "",
        f"**Root Path:** `{root_dir}`",
        f"**Total Files:** {len(file_paths)}",
        "",
        "### Folder Tree",
        "",
        "```text",
        *tree_lines,
        "```",
        "",
        "### All File Paths from Root",
        "",
    ]

    for fp in file_paths:
        full_p = (root_dir / fp).resolve()
        lines.append(f"- `{fp}` — `{full_p}`")

    lines.extend(["", "---", ""])
    return lines


def read_text_safe(file_path: Path) -> str:
    try:
        return file_path.read_text(encoding="utf-8", errors="replace")
    except OSError:
        return ""


def parse_exports(content: str) -> list[str]:
    symbols: list[str] = []
    seen: set[str] = set()

    for match in NAMED_EXPORT_RE.findall(content):
        name = match.strip()
        if name and name not in seen:
            seen.add(name)
            symbols.append(name)

    for group in EXPORT_LIST_RE.findall(content):
        for raw_item in group.split(","):
            part = raw_item.strip()
            if not part:
                continue
            part = re.sub(r"^type\s+", "", part).strip()
            alias_match = re.match(r"^[A-Za-z_][A-Za-z0-9_]*\s+as\s+([A-Za-z_][A-Za-z0-9_]*)$", part)
            sym = alias_match.group(1).strip() if alias_match else part.split()[0].strip()
            if sym and sym not in seen:
                seen.add(sym)
                symbols.append(sym)

    if DEFAULT_EXPORT_RE.search(content) and "default" not in seen:
        seen.add("default")
        symbols.append("default")

    return symbols


def _extract_specifiers(content: str, file_path: Path) -> list[str]:
    specs: list[str] = []
    for spec in IMPORT_FROM_RE.findall(content):
        specs.append(spec.strip())
    for spec in REQUIRE_RE.findall(content):
        specs.append(spec.strip())
    if file_path.suffix.lower() == ".py":
        for mod in PY_IMPORT_FROM_RE.findall(content):
            specs.append(mod.strip())
        for mod_group in PY_IMPORT_RE.findall(content):
            for part in mod_group.split(","):
                cleaned = part.strip().split(" as ")[0].strip()
                if cleaned:
                    specs.append(cleaned)
    return specs


def _resolve_specifier_to_file(
    spec: str,
    from_file: Path,
    root_dir: Path,
    file_set: set[Path],
) -> Path | None:
    if not spec:
        return None

    candidate_bases: list[Path] = []
    if spec.startswith("."):
        candidate_bases.append((from_file.parent / spec).resolve())
    elif spec.startswith("@/"):
        rel_part = spec[2:]
        candidate_bases.append((root_dir / rel_part).resolve())
        candidate_bases.append((root_dir / "src" / rel_part).resolve())
    elif from_file.suffix.lower() == ".py" and not spec.startswith("/"):
        rel_py = Path(*spec.split("."))
        candidate_bases.append((root_dir / rel_py).resolve())
        candidate_bases.append((root_dir / "src" / rel_py).resolve())
    else:
        return None

    suffix_candidates = [
        "",
        ".ts",
        ".tsx",
        ".js",
        ".jsx",
        ".mjs",
        ".cjs",
        ".py",
        ".json",
        "/index.ts",
        "/index.tsx",
        "/index.js",
        "/index.jsx",
        "/index.py",
    ]

    for base in candidate_bases:
        for suf in suffix_candidates:
            resolved = Path(f"{base}{suf}").resolve()
            if resolved in file_set and resolved.is_file():
                return resolved
    return None


def _imported_symbols_from_target(
    importer_content: str,
    target_file: Path,
    from_file: Path,
    root_dir: Path,
    file_set: set[Path],
) -> list[str]:
    imported: list[str] = []
    seen: set[str] = set()

    clause_re = re.compile(
        r"""import\s+(?:type\s+)?([\w*,\s{}\n\r$]+?)\s+from\s+["']([^"']+)["']""",
        re.MULTILINE,
    )
    for clause, spec in clause_re.findall(importer_content):
        resolved = _resolve_specifier_to_file(spec.strip(), from_file, root_dir, file_set)
        if resolved != target_file:
            continue

        cleaned_clause = clause.strip()
        if cleaned_clause.startswith("*"):
            continue

        brace_match = re.search(r"\{([^}]+)\}", cleaned_clause)
        if brace_match:
            for item in brace_match.group(1).split(","):
                token = re.sub(r"^type\s+", "", item.strip()).strip()
                if not token:
                    continue
                orig_name = re.split(r"\s+as\s+", token)[0].strip()
                if orig_name and orig_name not in seen:
                    seen.add(orig_name)
                    imported.append(orig_name)

        before_brace = cleaned_clause.split("{", 1)[0].strip().rstrip(",").strip()
        if before_brace and not before_brace.startswith("*"):
            default_local = re.split(r"\s+as\s+", before_brace)[0].strip()
            if default_local and "default" not in seen:
                seen.add("default")
                imported.append("default")

    return imported


def analyze_relations(
    target_file: Path,
    root_dir: Path,
    all_files: list[Path],
) -> dict[str, list[tuple[str, str]]]:
    """Return high-signal file relations for target_file (excluding noisy shared identifiers & default-only matches)."""
    resolved_target = target_file.resolve()
    file_set = {f.resolve() for f in all_files}
    target_rel = resolved_target.relative_to(root_dir).as_posix()
    target_content = read_text_safe(resolved_target)
    target_named_exports = [s for s in parse_exports(target_content) if s != "default"]
    target_named_export_set = set(target_named_exports)

    contents_by_file: dict[Path, str] = {}
    exports_by_file: dict[Path, list[str]] = {}
    for f_path in all_files:
        if f_path.suffix.lower() in CODE_EXTENSIONS:
            txt = read_text_safe(f_path)
            contents_by_file[f_path] = txt
            exports_by_file[f_path] = parse_exports(txt)

    outgoing: list[tuple[str, str]] = []
    outgoing_seen: set[str] = set()
    for spec in _extract_specifiers(target_content, resolved_target):
        dep = _resolve_specifier_to_file(spec, resolved_target, root_dir, file_set)
        if dep and dep != resolved_target:
            rel_dep = dep.relative_to(root_dir).as_posix()
            if rel_dep not in outgoing_seen:
                outgoing_seen.add(rel_dep)
                outgoing.append((rel_dep, f"via `{spec}`"))

    incoming: list[tuple[str, str]] = []
    incoming_seen: set[str] = set()
    for f_path, txt in contents_by_file.items():
        if f_path == resolved_target:
            continue
        for spec in _extract_specifiers(txt, f_path):
            dep = _resolve_specifier_to_file(spec, f_path, root_dir, file_set)
            if dep == resolved_target:
                rel_src = f_path.relative_to(root_dir).as_posix()
                if rel_src not in incoming_seen:
                    incoming_seen.add(rel_src)
                    incoming.append((rel_src, f"via `{spec}`"))

    symbol_links: list[tuple[str, str]] = []
    symbol_seen: set[str] = set()

    if target_named_export_set:
        for f_path, txt in contents_by_file.items():
            if f_path == resolved_target:
                continue
            rel_f = f_path.relative_to(root_dir).as_posix()
            imported_from_target = _imported_symbols_from_target(
                txt, resolved_target, f_path, root_dir, file_set
            )
            referenced_named = sorted(
                sym for sym in target_named_export_set
                if re.search(rf"\b{re.escape(sym)}\b", txt)
            )
            reasons: list[str] = []
            if imported_from_target:
                reasons.append(f"target imports {', '.join(f'`{s}`' for s in imported_from_target)}")
            if referenced_named:
                reasons.append(f"references {', '.join(f'`{s}`' for s in referenced_named)}")
            if reasons and rel_f not in symbol_seen:
                symbol_seen.add(rel_f)
                symbol_links.append((rel_f, "; ".join(reasons)))

    for f_path, f_exports in exports_by_file.items():
        if f_path == resolved_target:
            continue
        rel_f = f_path.relative_to(root_dir).as_posix()
        if rel_f in symbol_seen:
            continue
        f_named = [s for s in f_exports if s != "default"]
        if not f_named:
            continue
        matched_in_target = [
            sym for sym in f_named
            if re.search(rf"\b{re.escape(sym)}\b", target_content)
        ]
        if matched_in_target:
            symbol_seen.add(rel_f)
            symbol_links.append(
                (rel_f, f"target uses {', '.join(f'`{s}`' for s in sorted(matched_in_target))}")
            )

    path_refs: list[tuple[str, str]] = []
    target_stem = resolved_target.stem
    for f_path in all_files:
        if f_path == resolved_target:
            continue
        rel_f = f_path.relative_to(root_dir).as_posix()
        txt = contents_by_file.get(f_path) or read_text_safe(f_path)
        if target_rel in txt or (len(target_stem) >= 4 and re.search(rf"\b{re.escape(target_stem)}\b", txt)):
            path_refs.append((rel_f, f"mentions `{target_stem}`"))

    siblings: list[tuple[str, str]] = []
    for f_path in all_files:
        if f_path == resolved_target:
            continue
        if f_path.parent == resolved_target.parent:
            rel_f = f_path.relative_to(root_dir).as_posix()
            siblings.append((rel_f, f"in `{resolved_target.parent.relative_to(root_dir).as_posix()}`"))

    return {
        "Imports From (Outgoing)": outgoing,
        "Imported By (Incoming)": incoming,
        "Exports & Symbols": symbol_links,
        "Path & Name References": path_refs,
        "Same Folder (Siblings)": siblings,
    }


def build_report_slug(target_file: Path, root_dir: Path) -> str:
    rel = target_file.resolve().relative_to(root_dir.resolve()).as_posix()
    no_ext = re.sub(r"\.[^.]+$", "", rel)
    cleaned = re.sub(r"[^A-Za-z0-9]+", "-", no_ext).strip("-")
    return cleaned or "target"


def _rank_file_match(query: str, f_path: Path, root_dir: Path) -> tuple[int, str]:
    q = query.replace("\\", "/").lstrip("./").lower()
    rel = f_path.relative_to(root_dir).as_posix().lower()
    if rel == q:
        return (0, rel)
    if rel.endswith("/" + q):
        return (1, rel)
    if f_path.name.lower() == q:
        return (2, rel)
    if f_path.stem.lower() == q:
        return (3, rel)
    if q in rel:
        return (4, rel)
    return (5, rel)


def resolve_target_file(raw_file_input: str, raw_root_input: str) -> tuple[Path | None, Path | None]:
    query = raw_file_input.strip().strip('"').strip("'")
    if not query:
        print("Error: No target file entered.")
        return None, None

    root_raw = raw_root_input.strip().strip('"').strip("'")
    if root_raw:
        root_dir = Path(root_raw).expanduser().resolve()
        if root_dir.exists() and root_dir.is_file():
            root_dir = root_dir.parent
    elif DEFAULT_PROJECT_ROOT.exists() and DEFAULT_PROJECT_ROOT.is_dir():
        root_dir = DEFAULT_PROJECT_ROOT.resolve()
    else:
        root_dir = Path.cwd().resolve()

    if not root_dir.exists() or not root_dir.is_dir():
        print(f"Error: Project directory not found -> {root_dir}")
        return None, None

    direct = Path(query).expanduser()
    if direct.is_absolute() and direct.exists() and direct.is_file():
        resolved = direct.resolve()
        inferred_root = root_dir
        try:
            resolved.relative_to(root_dir)
        except ValueError:
            for parent in [resolved.parent, *resolved.parents]:
                if (parent / "package.json").exists() or (parent / ".git").exists():
                    inferred_root = parent.resolve()
                    break
            else:
                inferred_root = resolved.parent
        return resolved, inferred_root

    all_files = collect_project_files(root_dir)
    q_norm = query.replace("\\", "/").lstrip("./").lower()
    matches: list[Path] = []
    for f_path in all_files:
        rel_lower = f_path.relative_to(root_dir).as_posix().lower()
        if "/" in q_norm:
            if rel_lower == q_norm or rel_lower.endswith("/" + q_norm) or q_norm in rel_lower:
                matches.append(f_path)
        else:
            if f_path.name.lower() == q_norm or f_path.stem.lower() == q_norm or q_norm in f_path.name.lower():
                matches.append(f_path)

    if not matches:
        print(f"Error: No file matching '{query}' found in {root_dir}")
        return None, root_dir

    matches.sort(key=lambda p: _rank_file_match(query, p, root_dir))
    if len(matches) == 1:
        return matches[0], root_dir

    print(f"\nFound {len(matches)} files matching '{query}':")
    for idx, m_path in enumerate(matches, start=1):
        print(f"  [{idx}] {m_path.relative_to(root_dir).as_posix()}")
        print(f"      Path: {m_path}")

    choice = input(f"Enter number [1-{len(matches)}] (or press Enter for [1]): ").strip()
    if not choice:
        return matches[0], root_dir
    if choice.isdigit() and 1 <= int(choice) <= len(matches):
        return matches[int(choice) - 1], root_dir

    print("Error: Invalid selection.")
    return None, root_dir


def main() -> None:
    raw_file_input = input("Enter target file path, partial path, or file name: ")
    raw_root_input = input("Enter project root directory (press Enter for default/parent): ")

    target_file, root_dir = resolve_target_file(raw_file_input, raw_root_input)
    if not target_file or not root_dir:
        return

    all_files = collect_project_files(root_dir)
    grouped = analyze_relations(target_file, root_dir, all_files)
    target_rel = target_file.relative_to(root_dir).as_posix()
    matched_count = len({rel for items in grouped.values() for rel, _ in items})

    lines: list[str] = [
        f"# Project Tree & Related Files: `{target_rel}`",
        "",
        *build_tree_and_paths_lines(root_dir),
        f"## 2. Related Files: `{target_rel}`",
        "",
        f"**Target File:** `{target_file}`",
        f"**Project Root:** `{root_dir}`",
        f"**Total Related Files:** {matched_count}",
        "",
    ]

    for category, items in grouped.items():
        if not items:
            continue
        lines.append(f"### {category} ({len(items)})")
        lines.append("")
        for rel_path, detail in items:
            lines.append(f"- `{rel_path}` — {detail}")
        lines.append("")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    slug = build_report_slug(target_file, root_dir)
    out_path = OUTPUT_DIR / f"related-{slug}.md"
    out_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Saved report ({matched_count} related files) to: {out_path}")


if __name__ == "__main__":
    main()