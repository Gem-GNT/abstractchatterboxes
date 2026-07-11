from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import sqlite3
from config import DATABASE

router = APIRouter()


class RegisterUser(BaseModel):
    username: str
    display_name: str


@router.post("/register")
def register(user: RegisterUser):

    db = sqlite3.connect(DATABASE)
    c = db.cursor()

    c.execute(
        "SELECT id FROM users WHERE username=?",
        (user.username,)
    )

    if c.fetchone():

        db.close()

        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    c.execute(

        """
        INSERT INTO users(username,display_name,avatar)
        VALUES(?,?,?)
        """,

        (
            user.username,
            user.display_name,
            ""
        )

    )

    db.commit()

    user_id = c.lastrowid

    db.close()

    return {
        "success": True,
        "user_id": user_id,
        "username": user.username,
        "display_name": user.display_name
    }
