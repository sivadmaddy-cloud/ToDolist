

//selecting the Element in html 
const input = document.getElementById("task-input");
const addbutt = document.getElementById("add-buttu");
const list = document.getElementById("list-container");

// Add button onclick
addbutt.onclick = function () {
    const text = input.value.trim();
    if(text === ""){
        alert("Enter A Task");
        return;
    }
    // create the li tag
    const li = document.createElement("li");
    //create the span tag
    const span = document.createElement("span")
    span.textContent = text;

    //Action button
    const action = document.createElement("div")
    action.className = "action-button"

    // edit button
    const editbutt = document.createElement("button");
    editbutt.textContent = "Edit";
    editbutt.className = "edit-butt";
    editbutt.onclick = function(){
        const newtexts = prompt(" Please Enter the Task");
        if (newtexts && newtexts.trim() !== ""){
            span.textContent = newtexts.trim();
        }
    }

    //completed button
     const completeButt = document.createElement("button");
    completeButt.textContent = "✅";
    completeButt.className = "complete-butt";
    completeButt.onclick = function(){
        span.classList.toggle("completed");
    }

    // delete button
    const delbutt = document.createElement("button");
    delbutt.textContent = "❌"
    delbutt.className = "delete-butt"
    delbutt.onclick = function(){
        li.remove();
    }

    //action button child
    action.appendChild(editbutt);
    action.appendChild(completeButt);
    action.appendChild(delbutt);
    
    //list add the span & action
    li.appendChild(span);
    li.appendChild(action);

    //list add the li
    list.appendChild(li);

    input.value = "";
}