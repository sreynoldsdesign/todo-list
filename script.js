let tasks = [];
const savedTasks = localStorage.getItem("tasks");

if (savedTasks){
    tasks = JSON.parse(savedTasks);
}

const input = document.querySelector("#taskInput")
const button = document.querySelector("#addBtn")
const list = document.querySelector("#taskList")
let currentFilter = "all";

button.addEventListener("click", function(){
    if (input.value === ""){
        return;
    }
    
    const newTask = {
        text: input.value,
        completed: false
    };

    tasks.push(newTask);

    input.value = "";
    
    renderTasks();
})

document.querySelector("#allBtn").addEventListener("click", function(){
    currentFilter = "all";
    renderTasks();
});

document.querySelector("#activeBtn").addEventListener("click", function(){
    currentFilter = "active";
    renderTasks();
});

document.querySelector("#doneBtn").addEventListener("click", function(){
    currentFilter = "completed";
    renderTasks();
});

function getFilteredTasks(){
    if (currentFilter === "active"){
        return tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed"){
        return tasks.filter(task => task.completed);
    }

    return tasks;
}

function renderTasks() {
    list.innerHTML = "";

    getFilteredTasks().forEach(function(task,index){
        const li = document.createElement("li");

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.addEventListener("click", () => {
            deleteTask(index);
        });

        li.innerText = task.text;

        if (task.completed){
            li.style.textDecoration = "line-through";
        }

        li.addEventListener("click",function () {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        });

        li.appendChild(deleteBtn);
        list.appendChild(li);
    });

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function deleteTask(index){
    tasks.splice(index,1);
    renderTasks();
}

renderTasks();