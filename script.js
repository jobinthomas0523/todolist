function addTask(){
    let todo = document.getElementById('todoData').value
    console.log(todo);//user data

    li=document.createElement('li')//create a new list item

    li.innerHTML = `
   <div class="flex items-center justify-around mt-5">
    <img src="https://cdn.pixabay.com/photo/2016/10/10/01/49/hook-1727484_1280.png"  width="20px">
    ${todo} 
    <i onclick="editTask(this)" class="fa-solid fa-pen"></i>
    <i class="fa-solid fa-trash"></i>
   </div>
    `//assign todo to the li tag

    document.getElementById('todoList').appendChild(li) //append each values to the list
      //  clear input after adding
    document.getElementById('todoData').value = "";
}




function editTask(emt){
    let li = emt.parentNode;
    console.log(li);
// childNodes[0] → <img>
// childNodes[1] → " "   (whitespace / newline)
// childNodes[2] → " wef "    your actual task text
// childNodes[3] → <i class="fa-pen">
// childNodes[4] → <i class="fa-trash"></i>
    
    // text node is at childNodes[2] (after the <img>)
    let oldText = li.childNodes[2].textContent.trim();

    let newTxt = prompt("Enter Task", oldText); 

    if(newTxt !== null && newTxt.trim() !== ""){
        li.childNodes[2].textContent = " " + newTxt + " "; // update only the text node
    }
}


function deleteTask(emt){
    emt.parentNode.remove(); // delete the task
}