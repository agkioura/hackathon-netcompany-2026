from flask import Flask
from flask_cors import CORS
from flask_pymongo import PyMongo

import os
from dotenv import load_dotenv

mongo = PyMongo()

def create_app():
    load_dotenv()
    app = Flask(__name__)
    CORS(app)
    
    app.config["MONGO_URI"] = f"mongodb+srv://{os.getenv("db_username")}:{os.getenv("db_password")}@cluster0.vlw27.mongodb.net/?appName=Cluster0"
    mongo.init_app(app)
    
    from .routes import main
    app.register_blueprint(main)

    return app