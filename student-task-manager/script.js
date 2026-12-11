// =================================
// STUDENT TASK MANAGEMENT SYSTEM
// =================================

// Get HTML elements
const taskForm = document.getElementById("taskForm");

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskCourse = document.getElementById("taskCourse");
const taskDate = document.getElementById("taskDueDate");
const taskPriority = document.getElementById("taskPriority");
const taskCategory = document.getElementById("taskCategory");

const taskContainer = document.getElementById("taskContainer");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const searchTask = document.getElementById("searchTask");
const filterStatus = document.getElementById("filterStatus");
const filterPriority = document.getElementById("filterPriority");

// Load saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

// Track the task being edited
let editingTaskId = null;

// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

    taskContainer.innerHTML = "";

    const searchValue = searchTask.value.toLowerCase();
    const statusValue = filterStatus.value;
    const priorityValue = filterPriority.value;

    const filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.title.toLowerCase().includes(searchValue) ||
            task.course.toLowerCase().includes(searchValue);

        const matchesStatus =
            statusValue === "All" ||
            task.status === statusValue;

        const matchesPriority =
            priorityValue === "All" ||
            task.priority === priorityValue;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    if (filteredTasks.length === 0) {
        taskContainer.textContent = "No tasks found. Add a new task!";
    }

    filteredTasks.forEach(task => {

        const taskCard = document.createElement("div");
        taskCard.className = "task-item";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = "Description: " + task.description;

        const course = document.createElement("p");
        course.textContent = "Course: " + task.course;

        const dueDate = document.createElement("p");
        dueDate.textContent = "Due Date: " + task.dueDate;

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + task.priority;

        const category = document.createElement("p");
        category.textContent = "Category: " + task.category;

        const status = document.createElement("p");
        status.textContent = "Status: " + task.status;

        const completeButton = document.createElement("button");
        completeButton.textContent =
            task.status === "Completed" ? "Mark Pending" : "Complete";

        completeButton.addEventListener("click", () => {
            toggleTask(task.id);
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskCard.append(
            title,
            description,
            course,
            dueDate,
            priority,
            category,
            status,
            completeButton,
            editButton,
            deleteButton
        );

        taskContainer.appendChild(taskCard);
    });

    updateDashboard();
}

// Update dashboard numbers
function updateDashboard() {

    totalTasks.textContent = tasks.length;

    const pending = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    pendingTasks.textContent = pending;
    completedTasks.textContent = completed;
}

// Add or update a task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();
    const course = taskCourse.value.trim();
    const dueDate = taskDate.value;
    const priority = taskPriority.value;
    const category = taskCategory.value;

    if (!title || !course || !dueDate) {
        alert("Please complete all required fields.");
        return;
    }

    if (editingTaskId !== null) {

        const task = tasks.find(
            item => item.id === editingTaskId
        );

        if (task) {
            task.title = title;
            task.description = description;
            task.course = course;
            task.dueDate = dueDate;
            task.priority = priority;
            task.category = category;
        }

        editingTaskId = null;

        taskForm.querySelector("button[type='submit']")
            .textContent = "Add Task";

    } else {

        const newTask = {
            id: Date.now().toString(),
            title: title,
            description: description,
            course: course,
            dueDate: dueDate,
            priority: priority,
            category: category,
            status: "Pending"
        };

        tasks.push(newTask);
    }

    saveTasks();
    displayTasks();

    taskForm.reset();

    alert("Task saved successfully!");
});

// Edit a task
function editTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    taskTitle.value = task.title;
    taskDescription.value = task.description;
    taskCourse.value = task.course;
    taskDate.value = task.dueDate;
    taskPriority.value = task.priority;
    taskCategory.value = task.category;

    editingTaskId = id;

    taskForm.querySelector("button[type='submit']")
        .textContent = "Update Task";

    taskForm.scrollIntoView({
        behavior: "smooth"
    });
}

// Delete a task
function deleteTask(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();

    if (editingTaskId === id) {
        editingTaskId = null;
        taskForm.reset();
        taskForm.querySelector("button[type='submit']")
            .textContent = "Add Task";
    }
}

// Mark task as completed or pending
function toggleTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    task.status =
        task.status === "Pending" ? "Completed" : "Pending";

    saveTasks();
    displayTasks();
}

// Search tasks
searchTask.addEventListener("input", displayTasks);

// Filter tasks
filterStatus.addEventListener("change", displayTasks);

filterPriority.addEventListener("change", displayTasks);

// Display saved tasks when the website opens
displayTasks();