let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

window.onload = function () {
    displayTasks();
};

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

function addTask(){
    let taskValue = taskInput.value.trim();
    if(taskValue === ""){
        alert("Please enter a task");
        return;
    }
    let task = {
        text: taskValue,
        completed: false
    };
    let tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
    taskInput.value = "";
}

function getTasks(){
    let tasks = localStorage.getItem("tasks");
    if(tasks === null){
        return [];
    }
    else{
        return JSON.parse(tasks);
    }
}

function displayTasks(){
    taskList.innerHTML = "";
    let tasks = getTasks();
    tasks.forEach(function(task, index){
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = task.text;
        span.classList.add("task-text");

        if(task.completed === true){
            span.classList.add("completed");
        }

        let buttonGroup = document.createElement("div");
        buttonGroup.classList.add("button-group");

        let completeBtn = document.createElement("button");
        completeBtn.innerText = "Complete";
        completeBtn.classList.add("complete-btn");

        completeBtn.onclick = function(){
            toggleComplete(index);
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.onclick = function(){
            deleteTask(index);
        };

        buttonGroup.appendChild(completeBtn);
        buttonGroup.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(buttonGroup);

        taskList.appendChild(li);

    });

}


function toggleComplete(index){
    let tasks = getTasks();
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}


function deleteTask(index){
    let tasks = getTasks();
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}