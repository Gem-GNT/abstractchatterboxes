const username =
localStorage.getItem("username");


const displayName =
localStorage.getItem("display_name");



document.getElementById("user").innerHTML =
"👤 " + displayName;



const savedAvatar =
localStorage.getItem("avatar");



if(savedAvatar){

    document
    .getElementById("my-avatar")
    .src =
    "http://192.168.1.85:8000/" + savedAvatar;

}



const socket = new WebSocket(
"ws://192.168.1.85:8000/ws"
);



socket.onmessage = function(event){


    console.log(event.data);


    const data =
    JSON.parse(event.data);



    const box =
    document.getElementById("messages");



    const msg =
    document.createElement("div");



    msg.className =
    "message";



    msg.innerHTML =
    `
    <img class="avatar"
    src="http://192.168.1.85:8000/${data.avatar || 'pfps/default.png'}">


    <div class="message-content">

        <b>${data.username}</b>


        <span>
        ${data.message}
        </span>


        <small class="message-time">
        ${data.time}
        </small>

    </div>
    `;



    box.appendChild(msg);



    box.scrollTop =
    box.scrollHeight;


};





function sendMessage(){


    const input =
    document.getElementById("message");



    const text =
    input.value.trim();



    if(!text)
        return;



    socket.send(

        JSON.stringify({

            username: username,

            message: text

        })

    );



    input.value = "";

}





function chooseAvatar(){

    document
    .getElementById("avatar-file")
    .click();

}





document
.getElementById("avatar-file")
.addEventListener(
"change",
async function(){


    const file =
    this.files[0];


    if(!file)
        return;



    const form =
    new FormData();



    form.append(
        "username",
        username
    );



    form.append(
        "avatar",
        file
    );



    const response =
    await fetch(

    "http://192.168.1.85:8000/upload-avatar",

    {

        method:"POST",

        body:form

    });



    const data =
    await response.json();



    localStorage.setItem(
        "avatar",
        data.avatar
    );



    document
    .getElementById("my-avatar")
    .src =
    "http://192.168.1.85:8000/"
    + data.avatar;


});
