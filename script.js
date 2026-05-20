let tasks = [];
const input = document.querySelector("#taskInput")
const button = document.querySelector("#addBtn")
const list = document.querySelector("#taskList")

button.addEventListener("click", function(){
    const newTask = input.value;

    tasks.push(newTask);

    input.value = "";

    renderTasks();
})

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach(function(task){
        const li = document.createElement("li");
        li.innerText = task;
        list.appendChild(li);
    });
}