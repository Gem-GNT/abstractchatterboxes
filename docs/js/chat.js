const API = "https://comments-articles-zope-upper.trycloudflare.com";

const username = localStorage.getItem("username");
const displayName = localStorage.getItem("display_name");

document.getElementById("user").innerHTML = "👤 " + displayName;

const savedAvatar = localStorage.getItem("avatar");

if (savedAvatar) {
    document.getElementById("my-avatar").src = API + "/" + savedAvatar;
}

const socket = new WebSocket(
    API.replace("https://", "wss://") + "/ws"
);

socket.onmessage = function(event){

    console.log(event.data);

    const data = JSON.parse(event.data);

    const box = document.getElementById("messages");

    const msg = document.createElement("div");

    msg.className = "message";

    msg.innerHTML = `
        <img class="avatar" src="${API}/${data.avatar || 'pfps/default.png'}">

        <div class="message-content">

            <b>${data.username}</b><br>

            <span>${data.message}</span><br>

            <small class="message-time">${data.time}</small>

        </div>
    `;

    box.appendChild(msg);

    box.scrollTop = box.scrollHeight;

};

function sendMessage(){

    const input = document.getElementById("message");

    const text = input.value.trim();

    if(!text) return;

    socket.send(JSON.stringify({

        username: username,
        message: text

    }));

    input.value = "";

}

function chooseAvatar(){

    document.getElementById("avatar-file").click();

}

document.getElementById("avatar-file").addEventListener(
"change",
async function(){

    const file = this.files[0];

    if(!file) return;

    const form = new FormData();

    form.append("username", username);
    form.append("avatar", file);

    const response = await fetch(
        API + "/upload-avatar",
        {
            method:"POST",
            body:form
        }
    );

    const data = await response.json();

    localStorage.setItem("avatar", data.avatar);

    document.getElementById("my-avatar").src =
        API + "/" + data.avatar;

});
