
const API_URL = "/api/planner";
const token = localStorage.getItem("smartstudy_token");

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

if (!token) {
    window.location.href = "/login.html";
}

function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "red" : "green";
}

async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...(options.headers || {})
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data;
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

async function loadTasks() {
    try {
        const data = await apiRequest(API_URL);
        taskList.innerHTML = "";

        if (!data.tasks || data.tasks.length === 0) {
            taskList.textContent = "No study tasks yet. Add your first task above!";
            return;
        }

        data.tasks.forEach(task => {
            const item = document.createElement("article");
            item.className = `task ${task.completed ? "done" : ""}`;

            const due = new Date(task.dueDate).toLocaleDateString();

            item.innerHTML = `
                <h3>${escapeHTML(task.title)}</h3>
                <p><strong>Subject:</strong> ${escapeHTML(task.subject)}</p>
                <p><strong>Due:</strong> ${escapeHTML(due)}</p>
                <p><strong>Priority:</strong> ${escapeHTML(task.priority)}</p>
                <p>${escapeHTML(task.description || "")}</p>
                <p><strong>Status:</strong> ${task.completed ? "Completed" : "Pending"}</p>

                <div class="actions">
                    <button class="complete" data-action="toggle">
                        ${task.completed ? "Mark Pending" : "Complete"}
                    </button>
                    <button data-action="edit">Edit</button>
                    <button class="delete" data-action="delete">Delete</button>
                </div>
            `;

            item.querySelectorAll("button").forEach(button => {
                button.addEventListener("click", () => {
                    const action = button.dataset.action;

                    if (action === "toggle") toggleTask(task);
                    if (action === "edit") editTask(task);
                    if (action === "delete") deleteTask(task._id);
                });
            });

            taskList.appendChild(item);
        });
    } catch (error) {
        taskList.textContent = error.message;
    }
}

taskForm.addEventListener("submit", async event => {
    event.preventDefault();

    const task = {
        title: document.getElementById("title").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        dueDate: document.getElementById("dueDate").value,
        priority: document.getElementById("priority").value,
        description: document.getElementById("description").value.trim()
    };

    try {
        await apiRequest(API_URL, {
            method: "POST",
            body: JSON.stringify(task)
        });

        taskForm.reset();
        document.getElementById("priority").value = "Medium";
        showMessage("Study task added successfully!");
        loadTasks();
    } catch (error) {
        showMessage(error.message, true);
    }
});

async function toggleTask(task) {
    try {
        await apiRequest(`${API_URL}/${task._id}`, {
            method: "PUT",
            body: JSON.stringify({ completed: !task.completed })
        });

        loadTasks();
    } catch (error) {
        showMessage(error.message, true);
    }
}

async function editTask(task) {
    const title = prompt("Enter the task title:", task.title);
    if (title === null) return;

    const subject = prompt("Enter the subject:", task.subject);
    if (subject === null) return;

    if (!title.trim() || !subject.trim()) {
        showMessage("Title and subject cannot be empty.", true);
        return;
    }

    try {
        await apiRequest(`${API_URL}/${task._id}`, {
            method: "PUT",
            body: JSON.stringify({
                title: title.trim(),
                subject: subject.trim()
            })
        });

        showMessage("Task updated successfully!");
        loadTasks();
    } catch (error) {
        showMessage(error.message, true);
    }
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showMessage("Task deleted successfully!");
        loadTasks();
    } catch (error) {
        showMessage(error.message, true);
    }
}

loadTasks();
