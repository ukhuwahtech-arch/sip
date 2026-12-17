# C:\Users\dxiau\sip-main\dev-py\combine_related_files.py
from pathlib import Path

from find_related_files import (
    DEFAULT_PROJECT_ROOT,
    IGNORED_DIRS,
    analyze_relations,
    build_report_slug,
    collect_project_files,
    read_text_safe,
    resolve_target_file,
)

OUTPUT_DIR = Path(r"C:\Users\dxiau\sip-main\dev-py\md-saved")


def _format_bytes(num_bytes: int) -> str:
    if num_bytes < 1024:
        return f"{num_bytes} B"
    kb = num_bytes / 1024
    if kb < 1024:
        return f"{kb:.2f} KB"
    mb = kb / 1024
    return f"{mb:.2f} MB"


def _fence_lang_for_file(file_path: Path) -> str:
    ext = file_path.suffix.lower()
    mapping = {
        ".ts": "ts",
        ".tsx": "tsx",
        ".js": "js",
        ".jsx": "jsx",
        ".mjs": "mjs",
        ".cjs": "cjs",
        ".py": "python",
        ".json": "json",
        ".md": "markdown",
        ".sql": "sql",
        ".css": "css",
        ".scss": "scss",
        ".html": "html",
        ".xml": "xml",
        ".yaml": "yaml",
        ".yml": "yaml",
        ".toml": "toml",
        ".sh": "bash",
    }
    return mapping.get(ext, ext.lstrip(".") or "text")


def _path_comment_for_file(file_path: Path, rel_path: str) -> str | None:
    ext = file_path.suffix.lower()
    if ext in {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".scss", ".sql"}:
        return f"// {rel_path}"
    if ext in {".py", ".sh", ".yaml", ".yml", ".toml"}:
        return f"# {rel_path}"
    if ext in {".html", ".xml", ".md"}:
        return f"<!-- {rel_path} -->"
    return None


def _get_child_paths(root_dir: Path) -> list[str]:
    file_paths: list[str] = []
    for path in sorted(root_dir.rglob("*"), key=lambda p: p.as_posix().lower()):
        if any(part in IGNORED_DIRS for part in path.relative_to(root_dir).parts):
            continue
        if path.is_file():
            file_paths.append(path.relative_to(root_dir).as_posix())
    return file_paths


def _build_tree_lines(current_dir: Path, prefix: str = "") -> list[str]:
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
            lines.extend(_build_tree_lines(entry, prefix + extension))
    return lines


def _build_tree_and_paths_lines(root_dir: Path) -> list[str]:
    file_paths = _get_child_paths(root_dir)
    tree_lines = [f"{root_dir.name}/", *_build_tree_lines(root_dir)]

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


def _format_file_section(rel_path: str, abs_path: Path, role_label: str) -> list[str]:
    content = read_text_safe(abs_path).rstrip("\r\n")
    lang = _fence_lang_for_file(abs_path)
    comment_line = _path_comment_for_file(abs_path, rel_path)

    section: list[str] = [
        f"### `{rel_path}`",
        "",
        f"- **Role:** {role_label}",
        f"- **File Name:** `{abs_path.name}`",
        f"- **Full Path:** `{abs_path}`",
        "",
    ]

    if comment_line is None:
        section.append(f"**File:** `{rel_path}`")
        section.append("")
        section.append(f"```{lang}")
        section.append(content)
        section.append("```")
    else:
        section.append(f"```{lang}")
        section.append(comment_line)
        section.append(content)
        section.append("```")

    section.extend(["", "---", ""])
    return section


def main() -> None:
    raw_file_input = input("Enter target file path, partial path, or file name: ")
    raw_root_input = input("Enter project root directory (press Enter for default/parent): ")

    target_file, root_dir = resolve_target_file(raw_file_input, raw_root_input)
    if not target_file or not root_dir:
        return

    all_files = collect_project_files(root_dir)
    grouped = analyze_relations(target_file, root_dir, all_files)

    target_rel = target_file.resolve().relative_to(root_dir.resolve()).as_posix()

    # Collect unique related files while preserving first-seen category order
    related_roles: dict[str, list[str]] = {}
    for category, items in grouped.items():
        for rel_path, detail in items:
            if rel_path == target_rel:
                continue
            related_roles.setdefault(rel_path, []).append(f"{category} ({detail})")

    lines: list[str] = [
        f"# Project Tree & Combined Related Files: `{target_rel}`",
        "",
        *_build_tree_and_paths_lines(root_dir),
        f"## 2. Combined Files Summary: `{target_rel}`",
        "",
        f"**Target File:** `{target_rel}` (`{target_file.resolve()}`)",
        f"**Project Root:** `{root_dir.resolve()}`",
        f"**Related Files Combined:** {len(related_roles)}",
        "",
        "### Included Files Index",
        "",
        f"- Target: `{target_rel}`",
    ]
    for idx, (rel_path, roles) in enumerate(related_roles.items(), start=1):
        lines.append(f"- {idx}. `{rel_path}` — {'; '.join(roles)}")

    lines.extend(["", "---", "", "## 3. Target File", ""])
    lines.extend(_format_file_section(target_rel, target_file.resolve(), "Target File"))

    lines.extend(["## 4. Combined Related Files", ""])
    for rel_path, roles in related_roles.items():
        abs_path = (root_dir / rel_path).resolve()
        if not abs_path.exists() or not abs_path.is_file():
            continue
        lines.extend(_format_file_section(rel_path, abs_path, "; ".join(roles)))

    final_text = "\n".join(lines)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    slug = build_report_slug(target_file, root_dir)
    out_path = OUTPUT_DIR / f"combined-related-{slug}.md"
    out_path.write_text(final_text, encoding="utf-8")

    char_count = len(final_text)
    file_bytes = out_path.stat().st_size

    print(f"Saved combined related files ({len(related_roles)} related files + target) to: {out_path}")
    print(f"Characters: {char_count:,}")
    print(f"File size: {_format_bytes(file_bytes)} ({file_bytes:,} bytes)")


if __name__ == "__main__":
    main()