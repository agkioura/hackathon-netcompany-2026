from flask import Flask
from flask_cors import CORS
from flask_pymongo import PyMongo
from .llm import Model

import os
from dotenv import load_dotenv

load_dotenv()

mongo = PyMongo()
model = Model("gpt-4.1", os.getenv("OPENAI_KEY"))

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    app.config["MONGO_URI"] = f"mongodb+srv://{os.getenv("db_username")}:{os.getenv("db_password")}@cluster0.vlw27.mongodb.net/?appName=Cluster0"
    mongo.init_app(app)
    
    from .routes import main
    app.register_blueprint(main)

    return app