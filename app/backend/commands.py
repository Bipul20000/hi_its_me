import os
from datetime import datetime
from app.backend.data import resume_data

def process_command(command):
    parts = command.strip().split()
    if not parts:
        return {"type": "text", "output": ""}
    
    cmd = parts[0].lower()
    args = parts[1:] if len(parts) > 1 else []
    
    # Standard Portfolio Commands
    if cmd == "help":
        return {
            "type": "text",
            "output": """Available commands:
  help        - Show this help message
  whoami      - Who is this developer?
  about       - About me
  skills      - Technical skills
  projects    - My projects
  experience  - Work experience
  education   - Educational background
  contact     - Contact information
  resume      - Open my resume
  clear       - Clear the terminal
  
  -- Creative Mode --
  ls          - List directory contents
  cd [dir]    - Change directory (navigate sections)
  cat [file]  - Read file contents
  pwd         - Print working directory
  date        - Show current date/time
  echo [text] - Echo back text
  sudo [cmd]  - Run with elevated privileges
"""
        }
    
    elif cmd == "whoami":
        return {
            "type": "text",
            "output": f"{resume_data['name']} - {resume_data['role']}"
        }
        
    elif cmd == "about":
        return {
            "type": "text",
            "output": resume_data["about"]
        }

    elif cmd == "skills":
        output = "Technical Skills:\n"
        for category, items in resume_data["skills"].items():
            output += f"  {category}: {', '.join(items)}\n"
        return {"type": "text", "output": output}
        
    elif cmd == "projects":
        output = "projects/\n"
        for project in resume_data["projects"]:
            links = []
            if project.get('link'): links.append(f"Demo: {project['link']}")
            if project.get('github'): links.append(f"Repo: {project['github']}")
            link_str = f" ({', '.join(links)})" if links else ""
            
            output += f"  * {project['name']}{link_str}\n    Tech: {project['tech']}\n    {project['description']}\n\n"
        return {"type": "text", "output": output}
        
    elif cmd == "experience":
        output = "experience/\n"
        for exp in resume_data["experience"]:
            output += f"  * {exp['role']} @ {exp['company']}\n    {exp['duration']}\n    {exp['description']}\n\n"
        return {"type": "text", "output": output}
        
    elif cmd == "education":
        output = "education/\n"
        for edu in resume_data["education"]:
            output += f"  * {edu['degree']}\n    {edu['institution']}\n    {edu['duration']} | {edu['score']}\n\n"
        return {"type": "text", "output": output}

    elif cmd == "contact":
        return {
            "type": "text",
            "output": f"""Contact Info:
  Email:    {resume_data.get('email', 'contact@bipul.dev')}
  GitHub:   {resume_data.get('social', {}).get('github', 'N/A')}
  LinkedIn: {resume_data.get('social', {}).get('linkedin', 'N/A')}"""
        }

    # Creative / System Commands
    elif cmd == "ls":
        return {
            "type": "text",
            "output": "about.txt  skills.txt  contact.txt  projects/  experience/  education/  resume.pdf"
        }
        
    elif cmd == "pwd":
        return {"type": "text", "output": "/home/visitor"}
        
    elif cmd == "date":
        return {"type": "text", "output": datetime.now().strftime("%a %b %d %H:%M:%S %Z %Y")}
        
    elif cmd == "echo":
        return {"type": "text", "output": " ".join(args)}
        
    elif cmd == "cd":
        if not args:
            return {"type": "text", "output": ""} # cd to home, do nothing meaningful for now
        
        target = args[0].replace("/", "")
        section_map = {
            "projects": "projects",
            "experience": "experience",
            "education": "experience", # Map education to experience section for now if they are together
            "skills": "skills",
            "about": "about",
            "contact": "contact"
        }
        
        if target == "..":
            return {"type": "text", "output": "Cannot go up from root."}
            
        if target in section_map:
            return {
                "type": "navigate",
                "target": section_map[target],
                "output": f"Navigating to {target}..."
            }
        else:
            return {"type": "error", "output": f"cd: no such file or directory: {target}"}

    elif cmd == "cat":
        if not args:
            return {"type": "error", "output": "cat: missing argument"}
        
        target = args[0]
        if target == "about.txt":
            return {"type": "text", "output": resume_data["about"]}
        elif target == "skills.txt":
            # Reuse skills logic
            output = "Technical Skills:\n"
            for category, items in resume_data["skills"].items():
                output += f"  {category}: {', '.join(items)}\n"
            return {"type": "text", "output": output}
        elif target == "contact.txt":
             return {
                "type": "text",
                "output": f"Email: {resume_data.get('email')}\nGitHub: {resume_data.get('social', {}).get('github')}"
            }
        elif target == "resume.pdf":
             return {"type": "error", "output": "cat: resume.pdf: defines a binary file (try 'resume' to open)"}
        else:
            return {"type": "error", "output": f"cat: {target}: No such file or directory"}

    elif cmd == "sudo":
        return {
            "type": "error", 
            "output": f"sudo: {' '.join(args) if args else 'command'}: Permission denied. User 'visitor' is not in the sudoers file. This incident will be reported."
        }

    elif cmd == "resume":
        return {
            "type": "link",
            "output": "/resume.pdf",
            "text": "Opening resume.pdf..."
        }
        
    elif cmd == "clear":
        return {"type": "clear", "output": ""}
        
    else:
        return {
            "type": "error",
            "output": f"zsh: command not found: {cmd}. Type 'help' for available commands."
        }
