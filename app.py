import re

from flask import Flask, jsonify, render_template, request, send_from_directory


app = Flask(__name__)


GREETING_RE = re.compile(r"\b(hello|hi|hey|namaste|hii|hola)\b", re.I)
HOW_ARE_RE = re.compile(r"\b(how are you|kaisi ho|kya haal|haal chaal)\b", re.I)
NAME_RE = re.compile(r"\b(what is your name|tumhara naam|naam kya|who are you)\b", re.I)
HELP_RE = re.compile(r"\b(help|madad|sahayata)\b", re.I)
THANKS_RE = re.compile(r"\b(thank you|thanks|dhanyavad|shukriya)\b", re.I)
BYE_RE = re.compile(r"\b(bye|goodbye|alvida|tata)\b", re.I)


def get_reply(message: str) -> str:
    text = message.strip()

    if not text:
        return "Kuch likhiye, main aapki madad ke liye yahan hoon."
    if BYE_RE.search(text):
        return "Alvida! Aapka din acha rahe. Kabhi bhi baat kar sakte hain."
    if THANKS_RE.search(text):
        return "You're welcome! Aur koi sawal ho to zaroor poochhiye."
    if NAME_RE.search(text):
        return "Main Miss Priti hoon, aapki dost aur Python chatbot assistant."
    if HOW_ARE_RE.search(text):
        return "Main bilkul theek hoon aur aapse baat karke khush hoon! Aap bataiye, aap kaise hain?"
    if HELP_RE.search(text):
        return "Main greetings, simple questions aur general conversation mein madad kar sakti hoon. Aap kya poochna chahenge?"
    if GREETING_RE.search(text):
        return "Namaste! Main Miss Priti hoon. Aaj main aapki kya madad kar sakti hoon?"
    if "?" in text:
        return "Aapka sawal interesting hai. Thoda aur detail dein, taaki main behtar jawab de sakun."

    return "Samajh gayi. Aap thoda aur detail batayein, main aapki madad karne ki koshish karungi."


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/avatar")
def avatar():
    return send_from_directory(app.root_path, "miss_priti.jpg")


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "")
    if not isinstance(message, str):
        return jsonify(error="Message must be a string."), 400

    reply = get_reply(message)
    return jsonify(reply=reply)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
