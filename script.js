let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    input.value = "";
    saveData();
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveData();
    renderTasks();
}

function editTask(id) {

    let task = tasks.find(task => task.id === id);

    let newText = prompt("Edit Task:", task.text);

    if (newText === null || newText.trim() === "") return;

    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, text: newText }
            : task
    );

    saveData();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveData();
    renderTasks();
}

function setFilter(type) {
    filter = type;
    renderTasks();
}

function renderTasks() {

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filtered = tasks.filter(task => {

        if (filter === "active")
            return !task.completed;

        if (filter === "completed")
            return task.completed;

        return true;
    });

    filtered.forEach(task => {

        let li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleTask(${task.id})"
                  class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">X</button>
            </div>
        `;

        list.appendChild(li);
    });
}

renderTasks();