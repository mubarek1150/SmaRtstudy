
const API_URL = "/api/notes";

 const token = localStorage.getItem("smartstudy_token");

const noteForm = document.getElementById("noteForm");
const notesList = document.getElementById("notesList");
const message = document.getElementById("message");

let editingNoteId = null;

// Check login
if (!token) {
    window.location.href = "/login.html";
}

// API request helper
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers
        }
    });

    const data = await response.json();

   if (response.status === 401) {
    localStorage.removeItem("smartstudy_token");
    localStorage.removeItem("smartstudy_user");

    window.location.href = "/login.html";
    throw new Error("Please log in again.");
}

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
    }

    return data;
}

// Load notes
async function loadNotes() {
    try {
        const notes = await apiRequest(API_URL);

        notesList.innerHTML = "";

        if (notes.length === 0) {
            notesList.textContent = "No notes yet. Create your first note!";
            return;
        }

        notes.forEach(note => {
            const card = document.createElement("article");
            card.className = "note-card";

            const title = document.createElement("h3");
            title.textContent = note.title;

            const subject = document.createElement("div");
            subject.className = "subject";
            subject.textContent = `Subject: ${note.subject}`;

            const content = document.createElement("p");
            content.textContent = note.content;

            const editButton = document.createElement("button");
            editButton.className = "edit";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editNote(note));

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteNote(note._id));

            card.append(title, subject, content, editButton, deleteButton);
            notesList.appendChild(card);
        });

    } catch (error) {
        notesList.textContent = error.message;
    }
}

// Save or update note
noteForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const note = {
        title: document.getElementById("title").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        content: document.getElementById("content").value.trim()
    };

    try {
        if (editingNoteId) {
            await apiRequest(`${API_URL}/${editingNoteId}`, {
                method: "PUT",
                body: JSON.stringify(note)
            });

            message.textContent = "Note updated successfully!";
        } else {
            await apiRequest(API_URL, {
                method: "POST",
                body: JSON.stringify(note)
            });

            message.textContent = "Note saved successfully!";
        }

        resetForm();
        await loadNotes();

    } catch (error) {
        message.textContent = error.message;
    }
});

// Edit note
function editNote(note) {
    editingNoteId = note._id;

    document.getElementById("title").value = note.title;
    document.getElementById("subject").value = note.subject;
    document.getElementById("content").value = note.content;

    document.getElementById("formHeading").textContent = "Edit Note";
    document.getElementById("saveButton").textContent = "Update Note";
    document.getElementById("cancelEdit").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete note
async function deleteNote(id) {
    if (!confirm("Are you sure you want to delete this note?")) {
        return;
    }

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        message.textContent = "Note deleted successfully!";
        await loadNotes();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Reset form
function resetForm() {
    noteForm.reset();
    editingNoteId = null;

    document.getElementById("formHeading").textContent = "Create New Note";
    document.getElementById("saveButton").textContent = "Save Note";
    document.getElementById("cancelEdit").hidden = true;
}

document.getElementById("cancelEdit").addEventListener("click", resetForm);

// Start
loadNotes();
