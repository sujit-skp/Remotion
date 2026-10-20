#!/usr/bin/env python3
"""
Sequential File Renamer - Auto numbers files based on arrival order

Watches a folder and renames NEW files to:
  1.jpg, 2.mp4, 3.png, 4.exe, ... (keeps original extension)

How it works:
- On start: detects the highest number already used (e.g. if 5.jpg exists → starts at 6)
- Any file whose name is NOT purely a number (e.g. "photo (1).jpg", "vacation.png", "report.pdf")
  gets renamed to the next sequential number + its original extension.
- Files are processed in order of their **modification time** (oldest first) when multiple new files appear together.
  This usually reflects arrival order better than creation time when you copy files into the folder.
- Waits for file to finish copying/writing before renaming (safe for large files/downloads).
- Cross-platform (Windows, macOS, Linux). Requires only Python 3.6+ (standard library).

Usage examples:
  python sequential_file_renamer.py
  python sequential_file_renamer.py "C:/Users/Name/IncomingFiles" --log
  python sequential_file_renamer.py /home/user/watch_folder --interval 1.0 --stable-timeout 10

Press Ctrl+C to stop the watcher.

IMPORTANT:
- It is safe to keep this script inside the folder you are watching (it will NOT rename itself).
- However, for cleanliness, it's still recommended to keep the script in a different location
  (e.g. your Scripts folder or Desktop) and only pass the target folder as an argument.

NOTE ON ORDERING:
- The script sorts by file **modification time** (mtime).
- When you COPY files from another folder/phone/AI tool into the watched folder,
  mtime usually gets updated to the copy time → good for arrival order.
- If files keep their old timestamps, the numbering will follow the original file dates
  instead of the exact second you dropped them. This is a Windows/filesystem limitation.
"""

import os
import sys
import time
import argparse
from pathlib import Path
from datetime import datetime

# Path to this running script (used to prevent self-renaming)
RUNNING_SCRIPT = Path(sys.argv[0]).resolve() if sys.argv[0] else None

# Common temporary / system files to ignore
IGNORED_NAMES = {"desktop.ini", "thumbs.db", ".ds_store", "renamer.log"}
IGNORED_SUFFIXES = {".tmp", ".temp", ".part", ".crdownload", ".download", ".opdownload", ".partial"}


def get_max_number(folder: Path) -> int:
    """Find the highest number used by already-renamed files (e.g. 7 from 7.jpg)."""
    max_n = 0
    for p in folder.iterdir():
        if p.is_file() and not p.name.startswith("."):
            stem = p.stem
            if stem.isdigit():
                try:
                    max_n = max(max_n, int(stem))
                except ValueError:
                    continue
    return max_n


def is_file_stable(filepath: Path, timeout: float = 5.0, interval: float = 0.5) -> bool:
    """Wait until file size stops changing (copy/download finished) or timeout reached."""
    if not filepath.exists():
        return False

    last_size = -1
    start_time = time.time()

    while time.time() - start_time < timeout:
        try:
            current_size = filepath.stat().st_size
            if current_size == last_size and current_size > 0:
                return True
            last_size = current_size
            time.sleep(interval)
        except (OSError, FileNotFoundError):
            return False

    # Timeout reached — if we have a positive size, proceed anyway (large file still copying)
    return last_size > 0


def process_files(folder: Path, current_number: int, log_path: Path = None, stable_timeout: float = 5.0, force_renumber: bool = False) -> int:
    """One pass: find unnumbered files, sort by creation time, rename sequentially."""
    candidates = []

    for p in folder.iterdir():
        if not p.is_file():
            continue

        # Skip the running script itself (prevents self-renaming when script is in the watched folder)
        if RUNNING_SCRIPT and p.resolve() == RUNNING_SCRIPT:
            continue

        name_lower = p.name.lower()
        if name_lower in IGNORED_NAMES:
            continue
        if p.suffix.lower() in IGNORED_SUFFIXES:
            continue
        if p.stem.isdigit() and not force_renumber:
            continue  # already processed/numbered (unless in reset mode)
        candidates.append(p)

    if not candidates:
        return current_number

    # Sort by modification time (oldest first).
    # This better reflects "arrival time in the folder" when you copy/move files in.
    # (st_ctime often keeps the original creation date from the source location.)
    candidates.sort(key=lambda p: p.stat().st_mtime)

    for p in candidates:
        if not p.exists():
            continue
        if p.stem.isdigit() and not force_renumber:
            continue
        # Extra safety: skip script again (in case it was added before resolution)
        if RUNNING_SCRIPT and p.resolve() == RUNNING_SCRIPT:
            continue

        if is_file_stable(p, timeout=stable_timeout):
            new_name = f"{current_number}{p.suffix}"
            new_path = p.with_name(new_name)

            try:
                if new_path.exists():
                    print(f"⚠️  Collision: {new_name} already exists — skipping {p.name}")
                    continue

                p.rename(new_path)

                timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                msg = f"[{timestamp}] Renamed: {p.name} → {new_name}"
                print(msg)

                if log_path:
                    try:
                        with open(log_path, "a", encoding="utf-8") as f:
                            f.write(msg + "\n")
                    except Exception:
                        pass  # logging failure shouldn't stop the script

                current_number += 1

            except Exception as e:
                print(f"❌ Error renaming {p.name}: {e}")
        else:
            print(f"⏳ Still writing/copying — will retry later: {p.name}")

    return current_number


def main():
    parser = argparse.ArgumentParser(
        description="Watch a folder and auto-rename incoming files to 1.ext, 2.ext, 3.ext... preserving extensions."
    )
    parser.add_argument(
        "folder",
        nargs="?",
        default=".",
        help="Folder to watch (default: current directory)"
    )
    parser.add_argument(
        "--interval",
        type=float,
        default=2.0,
        help="How often to check for new files, in seconds (default: 2.0)"
    )
    parser.add_argument(
        "--stable-timeout",
        type=float,
        default=5.0,
        help="Maximum seconds to wait for a file to finish being written/copied (default: 5.0)"
    )
    parser.add_argument(
        "--log",
        action="store_true",
        help="Also append rename actions to 'renamer.log' inside the watched folder"
    )
    parser.add_argument(
        "--start-from",
        type=int,
        default=None,
        help="Force starting number (overrides auto-detection from existing numbered files)"
    )
    parser.add_argument(
        "--reset",
        action="store_true",
        help="Re-number ALL existing files from 1 (sorted by modification time). Requires --yes to actually execute."
    )
    parser.add_argument(
        "-y", "--yes",
        action="store_true",
        help="Confirm and proceed with dangerous operations like --reset (bypass safety prompt)."
    )

    args = parser.parse_args()

    folder = Path(args.folder).resolve()

    if not folder.exists():
        print(f"❌ Error: Folder does not exist: {folder}")
        sys.exit(1)
    if not folder.is_dir():
        print(f"❌ Error: Not a directory: {folder}")
        sys.exit(1)

    print("🚀 Sequential File Renamer started")
    print(f"   Watching folder : {folder}")
    print(f"   Check interval  : {args.interval} seconds")
    print(f"   Stable timeout  : {args.stable_timeout} seconds")
    if args.log:
        log_path = folder / "renamer.log"
        print(f"   Logging to      : {log_path}")
    else:
        log_path = None
        print("   Logging         : disabled (use --log to enable)")

    # Determine starting number / reset mode
    reset_mode = False
    if args.reset:
        if not args.yes:
            print("⚠️  RESET MODE requested but NOT confirmed.")
            print("   To actually re-number all files from 1, run with BOTH flags:")
            print("     --reset --yes")
            print("\n   Example:")
            print('     python sequential_file_renamer.py "C:/path/to/folder" --log --reset --yes')
            print("\n   Aborting for safety. No files were changed.")
            sys.exit(0)

        print("⚠️  RESET MODE ACTIVATED (confirmed with --yes)")
        print("   → ALL existing files will be re-numbered from 1 based on modification time order.")
        print("   → This is irreversible. Proceeding in 2 seconds...\n")
        time.sleep(2)
        next_number = 1
        reset_mode = True
    elif args.start_from is not None:
        next_number = args.start_from
        print(f"   Starting number : {next_number} (forced via --start-from)")
    else:
        max_existing = get_max_number(folder)
        next_number = max_existing + 1
        print(f"   Starting number : {next_number} (detected from existing numbered files)")

    print("\n   Drop files into the folder — they will be renamed automatically.")
    print("   Press Ctrl+C to stop.\n")

    # If reset mode was requested and confirmed, do one full re-numbering pass first
    if reset_mode:
        print("🔄 Performing full re-numbering now...\n")
        next_number = process_files(
            folder,
            next_number,
            log_path=log_path,
            stable_timeout=args.stable_timeout,
            force_renumber=True
        )
        print(f"\n✅ Reset complete. Next new file will be numbered {next_number}.\n")
        # After reset, continue watching normally for any new files

    try:
        while True:
            next_number = process_files(
                folder,
                next_number,
                log_path=log_path,
                stable_timeout=args.stable_timeout
            )
            time.sleep(args.interval)
    except KeyboardInterrupt:
        print("\n👋 Stopped by user. Have a great day!")
    except Exception as e:
        print(f"\n💥 Unexpected error: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()