


function addTask(){

    let taskInput = document.getElementById("taskInput")
    let span = document.createElement("span")
    span.className = "taskSpan"
    span.textContent = taskInput.value
    if(taskInput.value.trim() === ""){
        alert("ادخل المهمة")

        return;

    }
    tasks.push(taskInput.value)
    localStorage.setItem("tasks",JSON.stringify(tasks));
    json=JSON.parse(localStorage.getItem("tasks"));


        

    let taskList = document.getElementById("taskList")

    let li = document.createElement("li")
    
    li.appendChild(span)
    taskList.appendChild(li)
    taskCount()
    taskInput.value = ""


    let removeButton = document.createElement("button")
    removeButton.className = "removeButton"
    removeButton.textContent = "حذف"
    li.appendChild(removeButton)
    removeButton.onclick = function(){
        taskList.removeChild(li)
        taskCount()
    }

    let taskComplit = document.createElement("button")
    taskComplit.className = "taskComplit"

    taskComplit.textContent = "انجزت"
    li.appendChild(taskComplit)
    taskComplit.onclick = function(){
        if(span.style.color === "green"){
            span.style.color = "black"
            span.style.textDecoration = "none"
        }else{
            span.style.color = "green"
            span.style.textDecoration = "line-through"
        }
        }
    

    


    let taskEdit = document.createElement("button")
    taskEdit.className = "taskEdit"

    taskEdit.textContent = "تعديل"
    li.appendChild(taskEdit)
    taskEdit.onclick = function(){
        let taskInput = document.getElementById("taskInput")
        taskInput.value = span.textContent
        taskList.removeChild(li)
        taskCount()
    }

}
let tasks=[];

let taskButton = document.getElementById("taskButton")
taskButton.onclick = addTask

function taskCount(){
    let taskList = document.getElementById("taskList")
    let taskCount = document.getElementById("taskCount")
    taskCount.textContent = taskList.childElementCount
}







