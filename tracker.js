const taskInput =
document.getElementById("taskInput");

const addTaskBtn =
document.getElementById("addTask");

const taskList =
document.getElementById("taskList");

const progressFill =
document.getElementById("progressFill");

const progressText =
document.getElementById("progressText");

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function updateProgress(){

    const total =
    tasks.length;

    const done =
    tasks.filter(
    task => task.completed
    ).length;

    const percent =
    total === 0
    ? 0
    : Math.round(
        (done/total)*100
    );

    progressFill.style.width =
    percent + "%";

    progressText.textContent =
    percent + "%";

}

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li =
        document.createElement("li");

        li.className =
        "task-item";

        li.innerHTML = `
        <div class="task-left">

            <input
            type="checkbox"
            ${task.completed ? "checked" : ""}>

            <span class="${
            task.completed
            ? "task-completed"
            : ""
            }">

            ${task.text}

            </span>

        </div>

        <button
        class="delete-task">

        <i class="fa-solid fa-trash"></i>

        </button>
        `;

        const checkbox =
        li.querySelector("input");

        checkbox.addEventListener(
        "change",()=>{

            tasks[index].completed =
            checkbox.checked;

            saveTasks();

            renderTasks();

        });

        li.querySelector(
        ".delete-task"
        )
        .addEventListener(
        "click",()=>{

            tasks.splice(index,1);

            saveTasks();

            renderTasks();

        });

        taskList.appendChild(li);

    });

    updateProgress();

}

addTaskBtn.addEventListener("click",()=>{

    const value =
    taskInput.value.trim();

    if(!value) return;

    tasks.push({

        text:value,

        completed:false

    });

    saveTasks();

    renderTasks();

    taskInput.value="";

});

renderTasks();

function updateStats(){

    const total =
    tasks.length;

    const completed =
    tasks.filter(
    t => t.completed
    ).length;

    const totalTasks =
    document.getElementById(
    "totalTasks"
    );

    const completedTasks =
    document.getElementById(
    "completedTasks"
    );

    if(totalTasks){

        totalTasks.textContent =
        total;

    }

    if(completedTasks){

        completedTasks.textContent =
        completed;

    }

}

const oldRenderTasks =
renderTasks;

renderTasks = function(){

    oldRenderTasks();

    updateStats();

};

renderTasks();