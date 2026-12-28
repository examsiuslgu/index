"""Сборка автономного HTML без внешних библиотек. Для обычного запуска достаточно index.html."""
from base64 import b64encode
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
destination = ROOT.parent / "IUS-LGU Exams Portal.html"


def source(name):
    return (ROOT / name).read_text(encoding="utf-8")


def asset(name, mime):
    raw = (ROOT / "assets" / name).read_bytes()
    return "data:" + mime + ";base64," + b64encode(raw).decode("ascii")


def build():
    html = source("index.html")
    css = source("style.css")
    for image in ("subjects.png", "tower.png"):
        css = css.replace("assets/" + image, asset(image, "image/png"))
    html = html.replace("assets/mark.svg", asset("mark.svg", "image/svg+xml"))
    html = html.replace('<link rel="stylesheet" href="style.css">', "<style>\n" + css + "\n</style>")
    documents = {p.name: b64encode(p.read_bytes()).decode("ascii")
                 for p in (ROOT / "materials").glob("*.pdf")}
    session_images = {p.name: b64encode(p.read_bytes()).decode("ascii")
                      for p in (ROOT / "assets" / "sessions").glob("*.png")}
    code = [
        "<script>window.PORTAL_PDFS=" + json.dumps(documents) + "</script>",
        "<script>window.PORTAL_SESSION_IMAGES=" + json.dumps(session_images) + "</script>",
    ]
    for script in ("data/materials.js", "data/questions.js", "data/courses.js", "data/student.js",
                   "data/library.js", "transitions.js", "app.js"):
        html = html.replace(f'  <script src="{script}" defer></script>\n', "")
        js = source(script).replace("</script", r"<\/script")
        code.append("<script>\n" + js + "\n</script>")
    html = html.replace("</body>", "\n".join(code) + "\n</body>")
    html = html.replace("assets/cap.png", asset("cap.png", "image/png"))
    destination.write_text(html, encoding="utf-8")
    print(destination)


if __name__ == "__main__":
    build()
