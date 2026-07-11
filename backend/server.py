from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import initialize
from config import *
from routes.users import router as user_router

app = FastAPI(
    title=APP_NAME,
    version=VERSION
)

# Initialize the SQLite database
initialize()

# Allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # We'll restrict this later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register the user routes
app.include_router(user_router)


@app.get("/")
def home():
    return {
        "name": APP_NAME,
        "status": "online",
        "version": VERSION
    }


@app.get("/ping")
def ping():
    return {
        "response": "pong"
    }
