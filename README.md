# AI Knowledge-based Guitar Tutor

## Overview
A web application that helps users learn songs on guitar using AI-driven guidance. Users can get visualized chord charts accompanied with lyrics to better understand a given song.

## Project Structure
* Client: Frontend interface where users interact with the tutor.
* Server: Backend API and AI logic to receive user input and provide guitar guidance.

## Tech Stack
* Frontend: React.js
* Backend: Flask
* Database: ChromaDB
* AI:
    * LLM: gpt-4.1
    * embeddings: text-embedding-3-small

## How It Works

The AI Knowledge-Based Guitar Tutor uses a Large Language Model (LLM) combined with a vector-based embedding system to provide personalized and context-aware lessons:

1. When a user interacts with the tutor, their query is converted into an embedding using the embedding model mentioned previously.

2. The embedding is used to search a vector store containing song information and guitar knowledge.

3. The most relevant song and its context are retrieved and provided to the LLM.

4. The LLM generates lesson recommendations, chord suggestions, and explanations based on that song context.

This allows the tutor to provide highly relevant and context-aware guidance, making learning songs easier and more interactive.

## Content Sources

* Guitar chords and lyrics are sourced from [Ultimate Guitar](https://www.ultimate-guitar.com/) for educational purposes.

* This project is for learning and demonstration only, and does not claim ownership of any copyrighted songs or lyrics.
