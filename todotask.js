const prompt = require("prompt-sync")();

console.log("This is a to do task Project where you can add your task delete or view as well");

let tasks = ["gym" , "Study"]
let choice = ""
while (choice !== "Exit") {
    choice = prompt("What you want to choose Ask, View, Delete, Exit: ");

    
    if (choice == "Ask") {
        let userask = prompt("What you want to add the task:")
        tasks.push(userask)
        console.log("Task added Successfully");
    }
    else if(choice == "View"){
        if(tasks.length===0){
            console.log("No task is add to view");
        }
        else{
            for (let i = 0; i < tasks.length; i++){
                console.log(`${i + 1}.${tasks[i]}`);
            }        
        }    
    }
    else if(choice == "Delete"){
        if (tasks.length === 0) {
    }
        else{
            let tasknumber = Number(prompt("Enter task number to delete: "));
            if (tasknumber < 1 || tasknumber > tasks.length) {
                console.log("Invalid tasks");
            }
            else{
                tasks.splice(tasknumber -1, 1 );
                console.log("Task deleted successfully");
            }
        }
    }
    else if(choice == "Exit"){
        //console.log("Good Bye");
    }
    else{
        console.log("Invalid Operation");
    
    }
}
