const readline = require("readline-sync");

const tasks = [];

function addTask() {
    const task = readline.question("Enter task: ");

    tasks.push(task);

    console.log("✅ Task added!");
}

function viewTasks() {

    console.log("\n📋 YOUR TASKS:");

    if (tasks.length === 0) {
        console.log("No tasks available.");
        return;
    }

    tasks.forEach((task, index) => {
        console.log(`${index + 1}. ${task}`);
    });

    console.log(`\nTotal Tasks: ${tasks.length}`);
}

function deleteTask() {

    viewTasks();

    if (tasks.length === 0) {
        return;
    }

    const index = readline.questionInt(
        "\nEnter task number to delete: "
    );

    tasks.splice(index - 1, 1);

    console.log("❌ Task deleted!");
}

function showMenu() {

    console.log("\n======================");
    console.log("📝 TO-DO CLI APP");
    console.log("======================");
    console.log("1. Add Task");
    console.log("2. View Tasks");
    console.log("3. Delete Task");
    console.log("4. Exit");
}

let running = true;

while (running) {

    showMenu();

    const choice = readline.questionInt("\nChoose option: ");

    switch (choice) {

        case 1:
            addTask();
            break;

        case 2:
            viewTasks();
            break;

        case 3:
            deleteTask();
            break;

        case 4:
            running = false;
            console.log("👋 Goodbye!");
            break;

        default:
            console.log("Invalid choice.");
    }
}