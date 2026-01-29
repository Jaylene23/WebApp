let currentItem = null;

    window.onload = function() {
        let name = prompt("Please enter your name:");

        // this is for Checking user's input 
            if (name === null || name.trim() === "") {
                alert("You didn't enter your name.");
                console.log("No name entered | Timestamp: " + new Date());
            } else {
                let timestamp = new Date();
                alert("Hello there, " + name + "! Welcome:)!");
                console.log("Name: " + name + " | Timestamp: " + timestamp);
            }
        
        }
function listInputs() {
     let list = document.getElementById("Todo");
     let inputValue = list.value;

     if(inputValue !== "") {
        console.log("User added task: '" + inputValue + "' | Timestamp: " + new Date());
     } 
     
     
     // This is for update when the user updates its input list
    if (currentItem !== null) {
        //console.log("User DELETED task: '" + text.textContent + "' | Timestamp: " + new Date());
        currentItem.textContent = inputValue;
        currentItem = null;
        list.value = "";
        addBtn.textContent = "Add"; 
        return;
    }

     //This is for the text display
     let item = document.createElement("div");
     let text = document.createElement("span");
     text.textContent = inputValue;
     

    //This is for edit button 
    let Ebtn = document.createElement("button");
    Ebtn.textContent = "Edit";
    Ebtn.onclick = function () {
         list.value = text.textContent; 
         currentItem = text;             
         addBtn.textContent = "Update";  
         console.log("User clicked EDIT on task: '" + text.textContent + "' | Timestamp: " + new Date());
    };

    
    //This is for the delete button
    let Dbtn = document.createElement('button');
    Dbtn.textContent = "Delete";
    Dbtn.onclick = function () {
         console.log("User DELETED task: '" + text.textContent + "' | Timestamp: " + new Date());
         item.remove();
    }

    item.appendChild(text);
    item.appendChild(Ebtn);
    item.appendChild(Dbtn);

    document.getElementById("to-do-list").appendChild(item);
    list.value = "";
}
