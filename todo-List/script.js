document.addEventListener("DOMContentLoaded",()=>  {
    const taskInput=document.getElementById('tskin');
    const addtask=document.getElementById("btn");
    const todolist=document.getElementById("todo-list");

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((task)=>renderTask(task));

    addtask.addEventListener("click",()=>{
        const taskText=taskInput.value.trim();
        if (taskText==="") return;

        const newTask={
            id:Date.now(),
            text:taskText,
            completed:false
        }
        tasks.push(newTask);
        saveTask();
        taskInput.value="";
        renderTask(newTask);
    })

    function renderTask(task) {
        const li=document.createElement('li');
        li.innerHTML=`<span>${task.text}</span> <button>Delete</button>`
        todolist.appendChild(li);
    }

    function saveTask() {
        localStorage.setItem("tasks",JSON.stringify(tasks));
    }
})