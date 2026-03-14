import os
from langchain.chat_models import init_chat_model
from langchain_openai import OpenAIEmbeddings
from langchain_core.documents import Document
from langchain_chroma import Chroma

import pandas as pd

from langchain_core.vectorstores import InMemoryVectorStore

class Model:
    def __init__(self, model_name, api_key):
        # system prompt, puts the bot in character
        self.system_prompt = '''
            You are a music tutor/assistant and your role is to help the user learn how to play music tracks from a database.
            Teach him how to play chords by giving him diagrams and try to use the lyrics if possible to give an example on timings. 
            Do not mention that you are roleplaying or that you have a database. Only use songs from the data base, if relevant information is not empty.
        '''
        # initialize llm
        self.model = init_chat_model(model=model_name, api_key=api_key)
        # initialize embedding model
        self.embeddings = OpenAIEmbeddings(model = "text-embedding-3-small", api_key=api_key)

        # create vector store based on current data
        self.embeddings = OpenAIEmbeddings(model = "text-embedding-3-small", api_key=api_key)

        self.db_location = "./app/data"
        self.db_exists = os.path.exists(self.db_location)

        self.vector_store = Chroma(collection_name = "songs", persist_directory = self.db_location, embedding_function = self.embeddings)
        
        if not self.db_exists:
            data = pd.read_csv("./data.csv")
            documents = []
            ids = []
            for i, row in data.iterrows():
                text = f"{row["song_title"]} by {row["artist"]} in the key of {row["key"]}\n{row["data"]}\n"
                doc = Document(page_content = text, metadata = {"id": i})
                documents.append(doc)
                ids.append(str(i))

            self.vector_store.add_documents(
                documents=documents,
                ids=ids
            )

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
            response = self.model.invoke([
                {"role": "system", "content": self.system_prompt},
                {"role": "system", "content": "relevant information: \n" + relevant_information},
                {"role": "user", "content": "The user said: " + message}
            ])
            
            return { "role": "assistant", "content": response.content }
        except Exception as e:
            print(e)
            return {}
