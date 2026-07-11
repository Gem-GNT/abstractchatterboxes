from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from database import connect
import os
import shutil
import uuid


router = APIRouter()


UPLOAD_FOLDER = "pfps"


os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)



@router.post("/upload-avatar")
async def upload_avatar(
    username: str = Form(...),
    avatar: UploadFile = File(...)
):

    allowed = [
        "image/png",
        "image/jpeg",
        "image/webp"
    ]


    if avatar.content_type not in allowed:
        raise HTTPException(
            400,
            "Only PNG JPG WEBP allowed"
        )


    extension = avatar.filename.split(".")[-1]


    filename = (
        str(uuid.uuid4())
        + "."
        + extension
    )


    path = (
        UPLOAD_FOLDER
        + "/"
        + filename
    )


    with open(path,"wb") as buffer:

        shutil.copyfileobj(
            avatar.file,
            buffer
        )


    db = connect()


    db.execute(
        """
        UPDATE users
        SET avatar=?
        WHERE username=?
        """,
        (
            "pfps/" + filename,
            username
        )
    )


    db.commit()
    db.close()


    return {
        "avatar":
        "pfps/" + filename
    }
