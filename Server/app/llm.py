import os

from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate

from langchain_ollama import OllamaEmbeddings
from langchain_chroma import Chroma
from langchain_core.documents import Document

import pandas as pd

class Model:
    def __init__(self, model_name, api_key):
        # initialize llm
        self.model = ChatOllama(
            base_url="https://ollama.com",
            model=model_name,
            client_kwargs={
                "headers" :{
                    "Authorization": f"Bearer {api_key}"
                }
            }
        )
        # system prompt, puts the bot in character
        template = """
        You are a music tutor/assistant and your role is to help the user learn how to play music tracks from a database.
        Teach him how to play chords by giving him diagrams and try to use the lyrics if possible to give an example on timings. 
        if relevant information is empty do not suggest or reply to song suggestions.

        relevant information: 
        {relevant_information}

        ##################################
        User: {message}
        ##################################
        """

        prompt = ChatPromptTemplate.from_template(template)

        self.chain = prompt | self.model

        # initialize embedding model
        self.embeddings = OllamaEmbeddings(model="nomic-embed-text:v1.5")

        self.db_location = "./app/data"
        self.db_exists = os.path.exists(self.db_location)

        self.vector_store = Chroma(collection_name="songs", persist_directory=self.db_location, embedding_function=self.embeddings)
        
        try:
            # add songs to vector store
            if not self.db_exists:
                data = pd.read_csv("./data.csv")
                documents = []
                ids = []
                for i, row in data.iterrows():
                    text = f"{row['song_title']} by {row['artist']} in the key of {row['key']}\n{row['data']}\n"
                    doc = Document(page_content = text, metadata = {"id": i})
                    documents.append(doc)
                    ids.append(str(i))

                self.vector_store.add_documents(
                    documents=documents,
                    ids=ids
                )
        except Exception as e:
            print(e)

        self.retriever = self.vector_store.as_retriever(search_kwargs = {"k":1})

    def createResponse(self, message):
        try:
            # use retriever to get relevant information based on the user's message
            retrieved_documents = self.retriever.invoke(message)
            # put found data in a string
            relevant_information = ""
            for entry in retrieved_documents:
                relevant_information += entry.page_content + "\n"
            # get the llm's response based on the system prompt and the retrieved data
            response = self.chain.invoke({"relevant_information": relevant_information, "message": message})
            print(response)
            return { "role": "assistant", "content": response.content }
        except Exception as e:
            print(e)
            return {"error": str(e)}
