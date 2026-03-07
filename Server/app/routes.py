from flask import Blueprint, jsonify

main = Blueprint("main", __name__)

@main.route("/")
def landing():
    return "Hello World"

@main.route("/test")
def test():
    return "This is another endpoint"