from flask import Flask
from flask_cors import CORS
from .llm import Model

import os
from dotenv import load_dotenv

load_dotenv()

model = Model("gpt-4.1", os.getenv("OPENAI_KEY") or "YOUR API KEY")

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    from .routes import main
    app.register_blueprint(main)

    return app