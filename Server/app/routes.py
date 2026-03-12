from flask import Blueprint, jsonify, request
from . import mongo

main = Blueprint("main", __name__)

@main.route("/api/songList")
def songList(methods=["GET"]):
    songs = mongo.cx.test.songs.find({})
    list = []
    for song in songs:
        list.append(song)
    
    return jsonify(songsList = list)

@main.route("/api/song/<int:song_id>")
def song(song_id):
    return f"song id{song_id}"

@main.route("/api/llm/<string:message>", methods=['GET'])
def response_by_llm(message):
    response={
        "role":"Guitar Teacher",
        "content": f"Response for message: {message}"
    }

    return jsonify(response)