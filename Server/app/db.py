class database:
    def __init__(self,file):
        self.data = []
        try:
            with open(file,"r") as f:
                self.data = f.readlines()
        except Exception as e:
            print(e)
            self.data = []
            

    def get_data(self):
        return self.data