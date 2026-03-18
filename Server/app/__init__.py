from flask import Flask
from flask_cors import CORS
from .llm import Model

import os
from dotenv import load_dotenv

load_dotenv()

# create model object
model = Model("deepseek-v3.1:671b-cloud", os.getenv("API_KEY") or "YOUR API KEY")

def create_app():
    # initialize flask app and enable cors
    app = Flask(__name__)
    CORS(app)
    
    # add routes
    from .routes import main
    app.register_blueprint(main)

    return app