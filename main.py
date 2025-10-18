from flask import Flask, template_rendered

app = Flask(__name__)

@app.route('/')
def home():
    return template_rendered('template/index.html')