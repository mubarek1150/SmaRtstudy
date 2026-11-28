const chatForm = document.getElementById("chatForm");
const chatMessages = document.getElementById("chatMessages");

function addMessage(message, sender) {
    const item = document.createElement("div");

    item.className = `chat-message ${sender}`;
    item.textContent = message;

    chatMessages.append(item);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatForm) {
    chatForm.addEventListener("submit", async event => {
        event.preventDefault();

        const input = document.getElementById("chatInput");
        const button = chatForm.querySelector("button");
        const message = input.value.trim();

        if (!message) return;

        addMessage(message, "user");
        input.value = "";
        button.disabled = true;

        try {
            const data = await apiRequest("/ai/chat", {
                method: "POST",
                body: JSON.stringify({ message })
            });

          addMessage(data.reply, "assistant");

        } catch (error) {
            addMessage(error.message, "assistant");

        } finally {
            button.disabled = false;
            input.focus();
        }
    });
}