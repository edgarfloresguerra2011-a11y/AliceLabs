import requests, json, sys

OLLAMA = "http://localhost:11434"
MODEL = "llama3.2:1b"

def ask(prompt, timeout=120):
    try:
        r = requests.post(f"{OLLAMA}/api/generate",
            json={"model": MODEL, "prompt": prompt, "stream": False},
            timeout=timeout)
        return r.json().get("response", "").strip()
    except Exception as e:
        return f"ERROR: {e}"

def ask_json(prompt, timeout=120):
    full = prompt + "\n\nResponde SOLO con JSON valido. Sin texto extra, sin markdown, sin backticks."
    resp = ask(full, timeout)
    # clean
    resp = resp.strip()
    if resp.startswith("```"):
        resp = resp.split("\n",1)[1].rsplit("```",1)[0]
    try:
        return json.loads(resp)
    except:
        return {"raw": resp}

if __name__ == "__main__":
    task = sys.argv[1] if len(sys.argv) > 1 else "test"
    
    if task == "test":
        r = ask("Di solo: OLLAMA OK")
        print(r)
    
    elif task == "html_section":
        section = sys.argv[2] if len(sys.argv) > 2 else "hero"
        prompt = sys.argv[3] if len(sys.argv) > 3 else ""
        r = ask(prompt, timeout=180)
        print(r)
