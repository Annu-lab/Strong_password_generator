
from flask import Flask, render_template, request, jsonify
import random
import string

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():

    data = request.get_json()

    length = data["length"]

    password = ""
    characters = ""

    if data["lowercase"]:
        characters += string.ascii_lowercase

    if data["uppercase"]:
        characters += string.ascii_uppercase

    if data["numbers"]:
        characters += string.digits

    if data["symbols"]:
        characters += string.punctuation

    if not characters:
        return jsonify({"error": "Please select at least one option"}), 400

    if not isinstance(length, int) or isinstance(length, bool) or length < 4 or length > 128:
        return jsonify({"error": "Enter length between 4 and 128"}), 400

    for i in range(length):
        password += random.choice(characters)

    return jsonify({"password": password})


if __name__ == "__main__":
    app.run(debug=True)
