from flask import Blueprint, jsonify, request
from . import mongo
from . import model

main = Blueprint("main", __name__)

@main.route("/api/llm/<string:message>", methods=['GET'])
def response_by_llm(message):
    response = model.createResponse(message)

    return jsonify(response)