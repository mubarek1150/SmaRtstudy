
const API_URL = "/api/ai";
const token = localStorage.getItem("smartstudy_token");

const chatForm = document.getElementById("chatForm");
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");

// Display a message in the chat
function addMessage(message, sender) {
    if (!chatMessages) return;

    const item = document.createElement("div");

    item.className = `chat-message ${sender}`;
    item.textContent = message;

    chatMessages.appendChild(item);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// API request helper
async function apiRequest(url, options = {}) {
    if (!token) {
        localStorage.removeItem("smartstudy_user");
        window.location.href = "/login.html";
        throw new Error("Please log in first.");
    }

    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers
        }
    });

    let data = {};

    try {
        data = await response.json();
    } catch (error) {
        throw new Error("The server returned an invalid response.");
    }

    if (response.status === 401) {
        localStorage.removeItem("smartstudy_token");
        localStorage.removeItem("smartstudy_user");

        window.location.href = "/login.html";
        throw new Error("Your session expired. Please log in again.");
    }

    if (!response.ok) {
        throw new Error(data.message || "AI request failed.");
    }

    return data;
}

// Send chat message
if (chatForm && chatMessages && chatInput) {

    chatForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const message = chatInput.value.trim();
        const button = chatForm.querySelector("button");

        if (!message) return;

        // Display user message
        addMessage(message, "user");

        chatInput.value = "";
        chatInput.disabled = true;

        if (button) {
            button.disabled = true;
            button.textContent = "Thinking...";
        }

        try {
            const data = await apiRequest(`${API_URL}/chat`, {
                method: "POST",
                body: JSON.stringify({ message })
            });

            if (data.reply) {
                addMessage(data.reply, "assistant");
            } else {
                addMessage("The AI did not return a response.", "assistant");
            }

        } catch (error) {
            addMessage(error.message, "assistant");

        } finally {
            chatInput.disabled = false;

            if (button) {
                button.disabled = false;
                button.textContent = "Send";
            }

            chatInput.focus();
        }
    });

} else {
    console.error(
        "AI Assistant: Required HTML elements were not found."
    );
}
