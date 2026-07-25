function createTask(task){
    let taskList = document.getElementById("taskList")
    let li = document.createElement("li")
    let span = document.createElement("span")
    let removeButton = document.createElement("button")
    let taskComplit = document.createElement("button")
    let taskEdit = document.createElement("button")
    span.className = "taskSpan"
    span.textContent = task
    removeButton.className = "removeButton"
    removeButton.textContent = "حذف"
    removeButton.onclick = function(){
        let index = tasks.indexOf(task)
        tasks.splice(index,1)
        localStorage.setItem("tasks",JSON.stringify(tasks));
        taskList.removeChild(li)
        taskCount()
    }
    taskComplit.className = "taskComplit"
    taskComplit.textContent = "انجزت"
    taskComplit.onclick = function(){
        if(span.style.color === "green"){
            span.style.color = "black"
            span.style.textDecoration = "none"
        }else{
            span.style.color = "green"
            span.style.textDecoration = "line-through"
        }
    }
    taskEdit.className = "taskEdit"
    taskEdit.textContent = "تعديل"
    taskEdit.onclick = function(){
        let taskInput = document.getElementById("taskInput")
        taskInput.value = span.textContent
        let index = tasks.indexOf(task)
        tasks.splice(index,1)
        localStorage.setItem("tasks",JSON.stringify(tasks));
        taskList.removeChild(li)
        taskCount()
    }

    li.appendChild(span)
    li.appendChild(removeButton)
    li.appendChild(taskComplit)
    li.appendChild(taskEdit)
    taskList.appendChild(li)
    taskCount()
}




let tasks= JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(function(task){
    
    createTask(task)
})


function addTask(){

    let taskInput = document.getElementById("taskInput")
    if(taskInput.value.trim() === ""){
        alert("ادخل المهمة")

        return;

    }
    tasks.push(taskInput.value)
    localStorage.setItem("tasks",JSON.stringify(tasks));

    createTask(taskInput.value)
    taskInput.value = ""

}


let taskButton = document.getElementById("taskButton")
taskButton.onclick = addTask

function taskCount(){
    let taskList = document.getElementById("taskList")
    let taskCount = document.getElementById("taskCount")
    taskCount.textContent = taskList.childElementCount
}







