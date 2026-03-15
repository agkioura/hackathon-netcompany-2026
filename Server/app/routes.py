from flask import Blueprint, jsonify
from . import model

main = Blueprint("main", __name__)

# base endpoint for user input
@main.route("/api/llm/<string:message>", methods=['GET'])
def response_by_llm(message):
    response = model.createResponse(message)

    return jsonify(response)