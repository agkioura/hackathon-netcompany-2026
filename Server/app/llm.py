import os
from langchain.chat_models import init_chat_model
from langchain_openai import OpenAIEmbeddings

from langchain_core.vectorstores import InMemoryVectorStore

class Model:
    def __init__(self, model_name, api_key):
        # system prompt, puts the bot in character
        self.system_prompt = '''
            You are a music tutor/assistant and your role is to help the user learn how to play music tracks from a database.
            Teach him how to play chords by giving him diagrams and try to use the lyrics if possible to give an example on timings. 
            Do not mention that you are roleplaying or that you have a database.
        '''
        # initialize llm
        self.model = init_chat_model(model=model_name, api_key=api_key)
        # initialize embedding model
        self.embeddings = OpenAIEmbeddings(model = "text-embedding-3-small", api_key=api_key)

        text = []

        # with open("./app/data/test.txt", "r") as f:
        #     text = f.readlines()

        # create vector store based on current data
        vectorstore = InMemoryVectorStore.from_texts(text, embedding = self.embeddings)

        self.retriever = vectorstore.as_retriever()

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
