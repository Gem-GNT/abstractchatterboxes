from fastapi import APIRouter, HTTPException
from passlib.context import CryptContext
from pydantic import BaseModel
from database import connect

router = APIRouter()

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


class RegisterRequest(BaseModel):
    username: str
    display_name: str
    password: str


class LoginRequest(BaseModel):
    username: str
    password: str


@router.post("/register")
def register(user: RegisterRequest):

    if len(user.password.encode("utf-8")) > 72:
        raise HTTPException(
            status_code=400,
            detail="Password too long (maximum 72 characters)"
        )

    db = connect()
    cursor = db.cursor()

    existing = cursor.execute(
        "SELECT * FROM users WHERE username=?",
        (user.username,)
    ).fetchone()

    if existing:
        db.close()
        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    password_hash = pwd_context.hash(user.password)

    cursor.execute(
        """
        INSERT INTO users
        (username, display_name, password_hash)
        VALUES (?, ?, ?)
        """,
        (
            user.username,
            user.display_name,
            password_hash
        )
    )

    db.commit()
    db.close()

    return {
        "message": "Account created",
        "username": user.username
    }


@router.post("/login")
def login(user: LoginRequest):

    db = connect()
    cursor = db.cursor()

    account = cursor.execute(
        "SELECT * FROM users WHERE username=?",
        (user.username,)
    ).fetchone()

    db.close()

    if not account:
        raise HTTPException(
            status_code=400,
            detail="Invalid username or password"
        )

    if not pwd_context.verify(
        user.password,
        account["password_hash"]
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid username or password"
        )

    return {
        "message": "Login successful",
        "username": account["username"],
        "display_name": account["display_name"]
    }
