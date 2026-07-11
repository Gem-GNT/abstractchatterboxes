const API = "https://comments-articles-zope-upper.trycloudflare.com";

async function login(){

    const username =
    document.getElementById("username").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const status =
    document.getElementById("status");

    if(!username || !password){

        status.style.color="#ff5555";
        status.innerHTML="❌ Fill all fields";
        return;

    }

    status.innerHTML="⏳ Logging in...";

    try{

        const response = await fetch(
            API + "/login",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    username:username,
                    password:password
                })
            }
        );

        const data = await response.json();

        if(response.ok){

            localStorage.setItem("username", data.username);
            localStorage.setItem("display_name", data.display_name);
            localStorage.setItem("avatar", data.avatar);

            status.style.color="#00ff88";
            status.innerHTML="✅ Login successful";

            setTimeout(()=>{

                window.location.href="chat.html";

            },1000);

        }else{

            status.style.color="#ff5555";
            status.innerHTML="❌ "+data.detail;

        }

    }catch(error){

        status.style.color="#ff5555";
        status.innerHTML="❌ Server connection failed";

    }

}
