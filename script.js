let tasks = [];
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

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach(function(task,index){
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
}

function deleteTask(index){
    tasks.splice(index,1);
    renderTasks();
}