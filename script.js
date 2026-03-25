const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const text = input.value.trim();

    if (text.length < 6) {
        alert("Task must be at least 6 characters!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="task-item">
            <span class="task-text">${text}</span>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    list.appendChild(li);
    input.value = "";
});


list.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        event.target.closest("li").remove();
    }
});