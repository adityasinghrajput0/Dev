document.addEventListener('DOMContentLoaded', () => {
    const habitIn = document.getElementById('habitIn');
    const add_btn = document.getElementById('add-btn');
    const tracker = document.getElementById('tracker');
    const plus=document.getElementById('plus');
    const minus=document.getElementById('minus');

    let tasks = JSON.parse(localStorage.getItem('habits')) || [];
    tasks.forEach(task => renderTask(task));

    add_btn.addEventListener('click', () => {
        const input = habitIn.value.trim();
        if (input === "") return;
        const habit={
            text:input,
            count:0
        }
        tasks.push(habit);
        saveTask();
        habitIn.value = "";
        renderTask(habit);
    })

    function renderTask(task) {
        const t = document.createElement('div');
        t.innerHTML = `<div class="w-[62%] flex flex-start">${task.text}</div> <span class="btn-span">
        <button class="btn-style minus cursor-pointer">-</button><span id='count'>${task.count}</span><button class="btn-style plus hover:cursor-pointer">+</button></span>`;
        t.classList.add('t-style');

        const plus=t.querySelector('.plus');
        const minus=t.querySelector('.minus');
        const count=t.querySelector('#count');
        plus.addEventListener('click',()=>{
            task.count++;
            count.textContent=task.count;
            saveTask();
        })
        minus.addEventListener('click',()=>{
            if(task.count>0) task.count--;
            count.textContent=task.count;
            saveTask();
        })
        tracker.appendChild(t);
    }

    function saveTask() {
        localStorage.setItem('habits', JSON.stringify(tasks));
    }
})