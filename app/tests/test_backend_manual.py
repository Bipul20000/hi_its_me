import sys
import os
sys.path.append(os.getcwd())
try:
    from app.backend.commands import process_command
    
    cmds = ["help", "whoami", "skills", "projects", "resume", "foobar"]
    for cmd in cmds:
        print(f"--- CMD: {cmd} ---")
        print(process_command(cmd))
    print("Backend logic verification successful.")
except Exception as e:
    print(f"Error: {e}")
