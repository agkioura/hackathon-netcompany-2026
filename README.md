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

## Installation & Running the Project

### 1. Prerequisites

Make sure you have the following installed on your system:

* **Docker**
* **Docker CLI**

You will also need an **OpenAI API key** from https://platform.openai.com/.

---

## 2. Environment Setup

Before running the backend server, you must create an environment file.

1. Navigate to the `Server/` directory.
2. Create a file named `.env`.

Example structure:

```
project/
│
├─ Server/
│   ├─ .env
│   └─ ...
│
└─ Client/
```

Add your OpenAI API key inside the `.env` file:

```
OPENAI_KEY=your_openai_api_key_here
```

Replace `your_openai_api_key_here` with your actual key.

---

## 3. Build the Docker Images

### Backend (Flask Server)

From the `Server/` directory:

```bash
docker build -t server-image .
```

### Frontend (React Client)

From the `Client/` directory:

```bash
docker build -t client-image .
```

---

## 4. Run the Containers

### Start the Backend

```bash
docker run -p 5000:5000 --name flask-server server-image
```

The API will be available at:

```
http://localhost:5000
```

---

### Start the Frontend

```bash
docker run -p 3000:3000 --name react-client client-image
```

The web application will be available at:

```
http://localhost:3000
```

---

## 5. Stopping the Containers

To stop the running containers:

```bash
docker stop flask-server
docker stop react-client
```

To remove them:

```bash
docker rm flask-server react-client
```
