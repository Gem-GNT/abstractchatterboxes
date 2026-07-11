async function register() {

    const displayName = document.getElementById("displayName").value.trim();
    const username = document.getElementById("username").value.trim();
    const status = document.getElementById("status");

    if (displayName === "" || username === "") {
        status.style.color = "#ff5555";
        status.innerHTML = "❌ Please fill in both fields.";
        return;
    }

    status.style.color = "#ffffff";
    status.innerHTML = "⏳ Creating account...";

    try {

        const response = await fetch(
            "http://192.168.1.85:8000/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    display_name: displayName
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            localStorage.setItem("username", data.username);
            localStorage.setItem("displayName", data.display_name);

            status.style.color = "#00ff88";
            status.innerHTML = "✅ Account created successfully! Welcome, " + data.display_name + "!";

        } else {

            status.style.color = "#ff5555";
            status.innerHTML = "❌ " + data.detail;

        }

    } catch (error) {

        status.style.color = "#ff5555";
        status.innerHTML = "❌ Couldn't connect to the server.";

    }
}
