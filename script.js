const todo = [];
function AddTodo() {
    const taskInput = document.getElementById("taskInput");
    todo.push({ title: taskInput.value })
    taskInput.value = "";

    render()
}
function render() {
    const list = document.getElementById("todolist");
    list.innerHTML = "";
    for (let i = 0; i < todo.length; i++) {
        const li = document.createElement("li");
        li.textContent = todo[i].title;

        li.addEventListener("click", function () {
            li.classList.toggle("checked");
        })
        document.getElementById("todolist").appendChild(li);

        const span = document.createElement("span");
        span.textContent = "x";
        span.className = "close";


        span.addEventListener("click", function (e) {
            e.stopPropagation();
            todo.splice(i, 1);
            render();
        });

        li.appendChild(span);
        list.appendChild(li);
    }
}

