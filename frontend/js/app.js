
// SmartStudy Application JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // Display current date
    const dateElement = document.getElementById("todayDate");

    dateElement.textContent = new Date().toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

    // Mobile sidebar
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    // Close sidebar after navigation
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            sidebar.classList.remove("open");
        });
    });

    // Modal elements
    const modal = document.getElementById("taskModal");
    const planButton = document.getElementById("planButton");
    const addTaskButton = document.getElementById("addTaskButton");
    const closeModal = document.getElementById("closeModal");
    const taskForm = document.getElementById("taskForm");
    const taskList = document.getElementById("taskList");

    function openModal() {
        modal.classList.add("show");
    }

    function hideModal() {
        modal.classList.remove("show");
    }

    planButton.addEventListener("click", openModal);
    addTaskButton.addEventListener("click", openModal);
    closeModal.addEventListener("click", hideModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });

    // Create new study task
    taskForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("taskName").value.trim();
        const subject = document.getElementById("taskSubject").value.trim();
        const time = document.getElementById("taskTime").value;

        if (!name || !subject || !time) return;

        const formattedTime = new Date(
            `2000-01-01T${time}`
        ).toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit"
        });

        const task = document.createElement("div");
        task.className = "task";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = name;

        const description = document.createElement("small");
        description.textContent = `${subject} · ${formattedTime}`;

        details.append(title, description);
        task.append(checkbox, details);

        taskList.appendChild(task);

        taskForm.reset();
        hideModal();

    });

    // Task completion
    taskList.addEventListener("change", (event) => {

        if (event.target.type === "checkbox") {

            const task = event.target.closest(".task");

            const title = task.querySelector("strong");

            if (event.target.checked) {
                title.style.textDecoration = "line-through";
                title.style.opacity = "0.5";
            } else {
                title.style.textDecoration = "none";
                title.style.opacity = "1";
            }

        }

    });

});
