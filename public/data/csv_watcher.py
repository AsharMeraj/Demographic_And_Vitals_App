import time
import git
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
import os
import csv

# Folder where CSVs are generated
SOURCE_FOLDER = r"D:\Demographic and Vitals Showcase\Patient_Dashboard-master\template\public\data"

# Local repo folder
REPO_PATH = r"D:\Demographic and Vitals Showcase\Patient_Dashboard-master\rep-path\csv-sync-test"

# CSV files to watch
FILES_TO_WATCH = [
    "demographic_data2.csv",
    "MRayDataExport.csv"
]

repo = git.Repo(REPO_PATH)

def write_last_row_only(src_path, dest_path):
    """Read CSV, keep header + last row, write to destination."""
    with open(src_path, "r", newline="", encoding="utf-8") as f:
        reader = list(csv.reader(f))
        if len(reader) < 2:
            last_rows = reader  # empty or just header
        else:
            last_rows = [reader[0], reader[-1]]  # header + last row

    with open(dest_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerows(last_rows)

class CSVHandler(FileSystemEventHandler):
    def on_modified(self, event):
        file_name = os.path.basename(event.src_path)
        if file_name in FILES_TO_WATCH:
            print(f"Detected change in {file_name}")
            try:
                # Copy last row only to repo folder
                for f in FILES_TO_WATCH:
                    src = os.path.join(SOURCE_FOLDER, f)
                    dest = os.path.join(REPO_PATH, f)
                    write_last_row_only(src, dest)

                repo.git.add(all=True)
                repo.index.commit(f"Auto update: {', '.join(FILES_TO_WATCH)}")
                origin = repo.remote(name="origin")
                origin.push()
                print(f"Pushed last row of {', '.join(FILES_TO_WATCH)} to GitHub ✅")
            except Exception as e:
                print(f"Push failed: {e}")

if __name__ == "__main__":
    event_handler = CSVHandler()
    observer = Observer()
    observer.schedule(event_handler, path=SOURCE_FOLDER, recursive=False)
    observer.start()
    print("Watching for CSV updates...")
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
    observer.join()
