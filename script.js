
/* =====================================
   1. SELECTING HTML ELEMENTS
===================================== */

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDeadline = document.getElementById("task-deadline");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const pendingTasks = document.getElementById("pending-tasks");

const progressBar = document.getElementById("progress-bar");
const progressPercentage = document.getElementById("progress-percentage");
const progressMessage = document.getElementById("progress-message");

const filterButtons = document.querySelectorAll(".filter-btn");

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");


/* =====================================
   2. INITIAL DATA
===================================== */

// Retrieve saved tasks from Local Storage.

let tasks = [];

try {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (Array.isArray(savedTasks)) {

        tasks = savedTasks.map(function(task) {

            return {
                ...task,

                // Support older tasks saved with title instead of name.
                name: task.name ?? task.title ?? "",

                id: task.id ?? (
                    Date.now().toString() +
                    Math.random().toString(36).slice(2)
                ),

                completed: Boolean(task.completed),

                deadline: task.deadline || "",

                date: task.date || new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                })
            };

        });

    }

} catch (error) {

    tasks = [];

}


// Current selected filter.

let currentFilter = "all";


// Toast timer.

let toastTimer;


/* =====================================
   3. DISPLAY TODAY'S DATE
===================================== */

function displayDate() {

    const today = new Date();

    const day = today.toLocaleDateString("en-US", {
        weekday: "long"
    });

    const date = today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    document.getElementById("current-day").textContent = day;

    document.getElementById("current-date").textContent = date;

}


/* =====================================
   4. MOTIVATIONAL QUOTES
===================================== */

function displayQuote() {

    const quotes = [

        {
            text: "Great things are done by a series of small things brought together.",
            author: "Vincent van Gogh"
        },

        {
            text: "The secret of getting ahead is getting started.",
            author: "Mark Twain"
        },

        {
            text: "Believe you can and you're halfway there.",
            author: "Theodore Roosevelt"
        },

        {
            text: "Success is the sum of small efforts repeated day in and day out.",
            author: "Robert Collier"
        },

        {
            text: "It always seems impossible until it's done.",
            author: "Nelson Mandela"
        }

    ];

    const randomIndex = Math.floor(Math.random() * quotes.length);

    const selectedQuote = quotes[randomIndex];

    document.getElementById("motivational-quote").textContent =
        `"${selectedQuote.text}"`;

    document.querySelector(".quote-card span").textContent =
        `— ${selectedQuote.author}`;

}


/* =====================================
   5. SHOW NOTIFICATION
===================================== */

function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


/* =====================================
   6. SAVE TASKS
===================================== */

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


/* =====================================
   7. FORMAT TASK DEADLINES
===================================== */

function getDeadlineInfo(deadline) {

    if (!deadline) {
        return null;
    }

    const today = new Date();

    const todayString = [

        today.getFullYear(),

        String(today.getMonth() + 1).padStart(2, "0"),

        String(today.getDate()).padStart(2, "0")

    ].join("-");


    const [year, month, day] = deadline.split("-");

    const formattedDate = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    ).toLocaleDateString("en-US", {

        month: "short",

        day: "numeric",

        year: "numeric"

    });


    if (deadline < todayString) {

        return {
            text: `Overdue · ${formattedDate}`,
            className: "overdue"
        };

    }


    if (deadline === todayString) {

        return {
            text: `Due today · ${formattedDate}`,
            className: "due-today"
        };

    }


    return {
        text: `Upcoming · ${formattedDate}`,
        className: "upcoming"
    };

}


/* =====================================
   8. CREATE TASK CARD
===================================== */

function createTaskCard(task) {

    // Main task card.

    const taskItem = document.createElement("div");

    taskItem.className = "task-item";

    taskItem.dataset.id = String(task.id);


    // Checkbox.

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.className = "task-checkbox";

    checkbox.checked = task.completed;

    checkbox.setAttribute("aria-label", "Mark task as completed");


    // Task details container.

    const taskDetails = document.createElement("div");

    taskDetails.className = "task-details";


    // Task title.

    const taskTitle = document.createElement("span");

    taskTitle.className = "task-title";

    taskTitle.textContent = task.name;


    // Task creation date.

    const taskDate = document.createElement("span");

    taskDate.className = "task-date";

    taskDate.textContent = `Created: ${task.date}`;


    taskDetails.appendChild(taskTitle);

    taskDetails.appendChild(taskDate);


    // Task deadline.

    const deadlineInfo = getDeadlineInfo(task.deadline);

    if (deadlineInfo) {

        const deadlineElement = document.createElement("span");

        deadlineElement.className =
            `task-deadline ${deadlineInfo.className}`;

        deadlineElement.textContent = deadlineInfo.text;

        taskDetails.appendChild(deadlineElement);

    }


    // Task action buttons.

    const taskActions = document.createElement("div");

    taskActions.className = "task-actions";


    // Edit button.

    const editButton = document.createElement("button");

    editButton.className = "edit-btn";

    editButton.type = "button";

    editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';

    editButton.title = "Edit task";

    editButton.setAttribute("aria-label", "Edit task");


    // Delete button.

    const deleteButton = document.createElement("button");

    deleteButton.className = "delete-btn";

    deleteButton.type = "button";

    deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';

    deleteButton.title = "Delete task";

    deleteButton.setAttribute("aria-label", "Delete task");


    taskActions.appendChild(editButton);

    taskActions.appendChild(deleteButton);


    // Add elements to task card.

    taskItem.appendChild(checkbox);

    taskItem.appendChild(taskDetails);

    taskItem.appendChild(taskActions);


    // Completed styling.

    if (task.completed) {

        taskItem.classList.add("completed");

    }


    return taskItem;

}


/* =====================================
   9. DISPLAY TASKS
===================================== */

function displayTasks() {

    taskList.innerHTML = "";


    // Filter tasks.

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {

            return !task.completed;

        }

        if (currentFilter === "completed") {

            return task.completed;

        }

        return true;

    });


    // Display matching tasks.

    filteredTasks.forEach(function(task) {

        const taskCard = createTaskCard(task);

        taskList.appendChild(taskCard);

    });


    // Empty state.

    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

        if (tasks.length === 0) {

            emptyState.querySelector("h3").textContent = "No tasks yet!";

            emptyState.querySelector("p").textContent =
                "Add your first task and make today productive.";

        } else {

            emptyState.querySelector("h3").textContent =
                "No matching tasks!";

            emptyState.querySelector("p").textContent =
                "Try selecting another filter to see your tasks.";

        }

    } else {

        emptyState.style.display = "none";

    }


    // Update statistics and Local Storage.

    updateStatistics();

    saveTasks();

}


/* =====================================
   10. ADD NEW TASK
===================================== */

function addTask(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    const deadline = taskDeadline.value;


    // Validate task name.

    if (taskName === "") {

        showToast("Please enter a task!");

        taskInput.focus();

        return;

    }


    // Create new task.

    const newTask = {

        id: Date.now().toString() +
            Math.random().toString(36).slice(2),

        name: taskName,

        completed: false,

        deadline: deadline,

        date: new Date().toLocaleDateString("en-US", {

            month: "short",

            day: "numeric",

            year: "numeric"

        })

    };


    tasks.unshift(newTask);


    // Reset filter.

    currentFilter = "all";

    updateActiveFilter();


    // Clear inputs.

    taskInput.value = "";

    taskDeadline.value = "";


    displayTasks();

    showToast("Task added successfully!");

}


/* =====================================
   11. EDIT EXISTING TASK
===================================== */

function editTask(taskId) {

    // Find the selected task.

    const task = tasks.find(function(item) {

        return String(item.id) === String(taskId);

    });


    if (!task) {

        showToast("Task not found!");

        return;

    }


    // Get updated task name.

    const updatedName = prompt(
        "Edit your task:",
        task.name
    );


    if (updatedName === null) {
        return;
    }


    if (updatedName.trim() === "") {

        showToast("Task name cannot be empty!");

        return;

    }


    // Get updated deadline.

    const updatedDeadline = prompt(
        "Enter deadline (YYYY-MM-DD) or leave empty:",
        task.deadline || ""
    );


    if (updatedDeadline === null) {
        return;
    }


    const deadlineValue = updatedDeadline.trim();


    // Validate deadline.

    if (deadlineValue !== "") {

        const datePattern = /^\d{4}-\d{2}-\d{2}$/;

        if (!datePattern.test(deadlineValue)) {

            showToast("Please enter the date in YYYY-MM-DD format!");

            return;

        }


        const [year, month, day] = deadlineValue.split("-").map(Number);

        const date = new Date(year, month - 1, day);

        const isValidDate =
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day;

        if (!isValidDate) {

            showToast("Please enter a valid date!");

            return;

        }

    }


    // UPDATE THE ORIGINAL TASK OBJECT.

    task.name = updatedName.trim();

    task.deadline = deadlineValue;


    // Save updated task data.

    saveTasks();


    // Re-render task cards immediately.

    displayTasks();


    showToast("Task updated successfully!");

}


/* =====================================
   12. DELETE TASK
===================================== */

function deleteTask(taskId) {

    const confirmation = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmation) {
        return;
    }


    const taskIndex = tasks.findIndex(function(task) {

        return String(task.id) === String(taskId);

    });


    if (taskIndex === -1) {

        showToast("Task not found!");

        return;

    }


    tasks.splice(taskIndex, 1);


    displayTasks();

    showToast("Task deleted successfully!");

}


/* =====================================
   13. UPDATE TASK STATUS
===================================== */

function updateTaskStatus(taskId, isCompleted) {

    const task = tasks.find(function(item) {

        return String(item.id) === String(taskId);

    });


    if (!task) {
        return;
    }


    task.completed = isCompleted;


    displayTasks();


    showToast(

        isCompleted

            ? "Task completed successfully!"

            : "Task marked as pending!"

    );

}


/* =====================================
   14. UPDATE TASK STATISTICS
===================================== */

function updateStatistics() {

    const total = tasks.length;


    const completed = tasks.filter(function(task) {

        return task.completed === true;

    }).length;


    const pending = total - completed;


    // Update task counts.

    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;


    // Calculate progress.

    const percentage = total === 0

        ? 0

        : Math.round((completed / total) * 100);


    // Update progress bar.

    progressBar.style.width = percentage + "%";


    // Update percentage.

    progressPercentage.textContent = percentage + "%";


    // Update progress message.

    if (total === 0) {

        progressMessage.textContent =
            "Start adding tasks to track your progress!";

    }

    else if (percentage === 100) {

        progressMessage.textContent =
            "Amazing! All tasks completed!";

    }

    else if (percentage >= 50) {

        progressMessage.textContent =
            "Great progress! Keep going!";

    }

    else {

        progressMessage.textContent =
            "You're making progress. Keep it up!";

    }

}


/* =====================================
   15. FILTER TASKS
===================================== */

function updateActiveFilter() {

    filterButtons.forEach(function(button) {

        button.classList.toggle(

            "active",

            button.dataset.filter === currentFilter

        );

    });

}


// Filter button events.

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        updateActiveFilter();

        displayTasks();

    });

});


/* =====================================
   16. TASK LIST EVENT LISTENERS
===================================== */

// Handle Edit and Delete button clicks.

taskList.addEventListener("click", function(event) {

    const target = event.target;

    const taskItem = target.closest(".task-item");

    if (!taskItem) {
        return;
    }


    const taskId = taskItem.dataset.id;


    // Edit task.

    if (target.closest(".edit-btn")) {

        editTask(taskId);

        return;

    }


    // Delete task.

    if (target.closest(".delete-btn")) {

        deleteTask(taskId);

        return;

    }

});


// Handle task completion checkbox.

taskList.addEventListener("change", function(event) {

    if (event.target.classList.contains("task-checkbox")) {

        const taskItem = event.target.closest(".task-item");

        if (!taskItem) {
            return;
        }

        const taskId = taskItem.dataset.id;

        updateTaskStatus(taskId, event.target.checked);

    }

});


/* =====================================
   17. LIGHT AND DARK MODE
===================================== */

// Retrieve saved theme.

let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}


// Update theme button.

function updateThemeButton() {

    const isDarkMode =
        document.body.classList.contains("dark-mode");


    if (isDarkMode) {

        themeIcon.className = "fa-solid fa-sun";

        themeText.textContent = "Switch to Light Mode";

    } else {

        themeIcon.className = "fa-solid fa-moon";

        themeText.textContent = "Switch to Dark Mode";

    }

}


// Theme button click.

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");


    const currentTheme =
        document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";


    localStorage.setItem("theme", currentTheme);


    updateThemeButton();


    showToast(

        currentTheme === "dark"

            ? "Dark mode enabled!"

            : "Light mode enabled!"

    );

});


/* =====================================
   18. FORM EVENT LISTENER
===================================== */

taskForm.addEventListener("submit", addTask);


/* =====================================
   19. INITIAL APPLICATION SETUP
===================================== */

displayDate();

displayQuote();

updateThemeButton();

updateActiveFilter();

displayTasks();
