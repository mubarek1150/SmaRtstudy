const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

async function submitAuth(url, body) {
    const message = document.getElementById("authMessage");

    try {
        message.textContent = "Please wait...";
        message.className = "message";

        const response = await fetch(`/api/auth/${url}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        localStorage.setItem("smartstudy_token", data.token);
        localStorage.setItem(
            "smartstudy_user",
            JSON.stringify(data.user)
        );

        message.textContent = data.message;
        message.className = "message success";

        location.href = "/dashboard.html";

    } catch (error) {
        message.textContent = error.message;
        message.className = "message error";
    }
}

if (registerForm) {
    registerForm.addEventListener("submit", event => {
        event.preventDefault();

        submitAuth("register", {
            name: document.getElementById("registerName").value,
            email: document.getElementById("registerEmail").value,
            password: document.getElementById("registerPassword").value
        });
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", event => {
        event.preventDefault();

        submitAuth("login", {
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        });
    });
}