kconst API = "https://comments-articles-zope-upper.trycloudflare.com";

async function register() {

    const displayName = document.getElementById("displayName").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const status = document.getElementById("status");

    if (!displayName || !username || !password) {

        status.style.color = "#ff5555";
        status.innerHTML = "❌ Fill in all fields";
        return;

    }

    status.style.color = "#ffffff";
    status.innerHTML = "⏳ Creating account...";

    try {

        const response = await fetch(
            API + "/register",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    display_name: displayName,
                    username: username,
                    password: password

                })

            }
        );

        const data = await response.json();

        if (response.ok) {

            status.style.color = "#00ff88";
            status.innerHTML = "✅ Account created! Redirecting...";

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);

        } else {

            status.style.color = "#ff5555";
            status.innerHTML = "❌ " + data.detail;

        }

    } catch(error) {

        status.style.color = "#ff5555";
        status.innerHTML = "❌ Server connection failed";

    }

}
