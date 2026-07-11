from fastapi import WebSocket
from database import connect
import json
from datetime import datetime


connections = []



def get_avatar(username):

    db = connect()

    user = db.execute(
        """
        SELECT avatar
        FROM users
        WHERE username=?
        """,
        (username,)
    ).fetchone()

    db.close()


    if user and user["avatar"]:
        return user["avatar"]

    return "pfps/default.png"




async def send_old_messages(websocket):

    db = connect()

    messages = db.execute(
        """
        SELECT username, message, timestamp
        FROM messages
        ORDER BY id ASC
        LIMIT 50
        """
    ).fetchall()

    db.close()


    for msg in messages:

        await websocket.send_text(
            json.dumps({

                "username": msg["username"],

                "message": msg["message"],

                "time": msg["timestamp"],

                "avatar": get_avatar(msg["username"])

            })
        )





async def websocket_handler(websocket: WebSocket):

    await websocket.accept()

    connections.append(websocket)


    await send_old_messages(websocket)



    try:

        while True:


            data = await websocket.receive_text()


            msg = json.loads(data)



            db = connect()


            db.execute(
                """
                INSERT INTO messages(username,message)
                VALUES (?,?)
                """,
                (
                    msg["username"],
                    msg["message"]
                )
            )


            db.commit()

            db.close()



            msg["time"] = datetime.now().strftime("%H:%M")


            msg["avatar"] = get_avatar(
                msg["username"]
            )



            for connection in connections:

                await connection.send_text(
                    json.dumps(msg)
                )



    except:

        if websocket in connections:

            connections.remove(websocket)
