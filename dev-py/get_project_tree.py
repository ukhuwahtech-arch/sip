# C:\Users\dxiau\dev-py-code\get_project_tree.py
from pathlib import Path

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


def save_markdown(root_dir: Path, output_md: Path) -> None:
    file_paths = get_child_paths(root_dir)
    tree_lines = [f"{root_dir.name}/", *build_tree_lines(root_dir, root_dir)]

    md_content = [
        f"# Project Structure: `{root_dir.name}`",
        "",
        f"**Root Path:** `{root_dir}`",
        f"**Total Files:** {len(file_paths)}",
        "",
        "## Folder Tree",
        "",
        "```text",
        *tree_lines,
        "```",
        "",
        "## All File Paths",
        "",
        *[f"- `{fp}`" for fp in file_paths],
        "",
    ]

    output_md.parent.mkdir(parents=True, exist_ok=True)
    output_md.write_text("\n".join(md_content), encoding="utf-8")


def main() -> None:
    raw_input_path = input("Enter project directory path: ").strip().strip('"').strip("'")
    if not raw_input_path:
        print("Error: No path provided.")
        return

    root_dir = Path(raw_input_path).expanduser().resolve()
    if not root_dir.exists() or not root_dir.is_dir():
        print(f"Error: Directory not found -> {root_dir}")
        return

    output_md = OUTPUT_DIR / f"{root_dir.name}-project-tree.md"
    save_markdown(root_dir, output_md)
    print(f"Saved project tree and file list to: {output_md}")


if __name__ == "__main__":
    main()
