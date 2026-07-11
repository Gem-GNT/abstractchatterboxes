from pydantic import BaseModel

class User(BaseModel):
    username: str
    display_name: str

class Message(BaseModel):
    username: str
    message: str
