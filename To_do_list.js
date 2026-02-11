
// ...........VARIABLES...........
let inputText = document.getElementById("inputText");
let warning = document.getElementById('warning');
let button = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let searchText = document.getElementById('searchText');
let searchBtn = document.getElementById('searchBtn');


let tasks = [];



// ...........FILTERING TASKS...........
let allBtn = document.getElementById('allBtn');
let doneBtn = document.getElementById('doneBtn');
let pendingBtn = document.getElementById('pendingBtn');

allBtn.checked = true;

loadTasks();

allBtn.addEventListener('change', function(){
    if(allBtn.checked){
        applyView ();
    }
})

doneBtn.addEventListener('change', function(){
    if(doneBtn.checked){
        applyView ();
    }
})

pendingBtn.addEventListener('change', function(){
    if(pendingBtn.checked){
        applyView ();
    }
})

//----------------------------FUNCTIONS----------------------------
// ...........SAVE...........
function saveTasks(){
    localStorage.setItem('tasks',JSON.stringify(tasks))
}

// ...........LOAD...........
function loadTasks(){
    let savedTasks = localStorage.getItem('tasks');
    
    if(savedTasks){
        tasks = JSON.parse(savedTasks);
        applyView ();
    }
}

// ...........RENDER TASKS...........
function renderTasks(tasksToRender){
    taskList.innerText = '';//This empties the list
    tasksToRender.forEach(task => {
        createTask(task);
    });
}

//...........viewed tasks...........
function applyView (){
    
    let resultTasks = [];

    //-------filter by status------
    if(allBtn.checked){
        resultTasks = tasks;
    }else if(doneBtn.checked){
        resultTasks = tasks.filter(task => task.done);
    }else if(pendingBtn.checked){
        resultTasks = tasks.filter(task => !task.done);
    }

    //-------filter by search------
    let query = searchText.value.toLowerCase();
    
    if(query){
         resultTasks = resultTasks.filter(task =>
        task.text.toLowerCase().includes(query)
        );
    }

    

    renderTasks(resultTasks);
}

// ...........CREATE TASK...........
function createTask(task){
        // ...........CREATING ELEMENTS...........
    //...............LI........... 
    let li = document.createElement('li');

    // ...........CHECKBOX...........
    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id =task.id;
    checkbox.checked = task.done;

    // ...........LABEL...........
    let label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.innerText = task.text;

    if(task.done){
        label.classList.add('done');
    }
            // ...........TOGGLE DONE STATUS...........
    checkbox.addEventListener('change',function(){
        task.done = checkbox.checked;
        label.classList.toggle('done', task.done);

        saveTasks();
        // applyView ();

        if((doneBtn.checked && !task.done) || (pendingBtn.checked && task.done)){
            li.remove();
        }
    })

    
    // ........Toggle visibility of Delete button.........
    label.addEventListener('dblclick',function(e){
        e.stopPropagation();

          //------Checking if delete button already exists------
        let existingBtn = li.querySelector('.deleteBtn');

        if(existingBtn){
            existingBtn.remove();
            return;
        }else{

            // ...........DELETE BUTTON...........
            let delBtn = document.createElement('button');
            delBtn.innerText = 'Delete';
            delBtn.classList.add('deleteBtn');

            li.appendChild(delBtn);

            delBtn.addEventListener('click',function(e){
                e.stopPropagation();

                if(li.querySelector('.confirmBox')){
                    return;
                }
                let confirmBox = createConfirmBox(task,li);

                li.appendChild(confirmBox);

                document.body.addEventListener('click',function(e){
                    document.querySelectorAll('li').forEach(item => {
                        if(item !== li.contains(e.target)){
                            item.querySelector('.deleteBtn')?.remove();
                            item.querySelector('.confirmBox')?.remove();
                        }
                    });
                });
               

            });
                
        }
        
    })
        //---Adding elements to the li and then to the ul--- 
    li.appendChild(checkbox);
    li.appendChild(label);
    taskList.appendChild(li);
}

//...........confirmation box...........
function createConfirmBox(task,li){
    let confirmBox = document.createElement('div');
    confirmBox.classList.add('confirmBox');

    let message = document.createElement('p');
    message.innerText = "Are you sure you want to delete this task?";
    confirmBox.appendChild(message);

    let yesBtn = document.createElement('button');
    yesBtn.innerText = "Yes";
    confirmBox.appendChild(yesBtn);

    let noBtn = document.createElement('button');
    noBtn.innerText = "No";
    confirmBox.appendChild(noBtn);

    li.appendChild(confirmBox);

    yesBtn.addEventListener('click',function(){
        let index = tasks.filter(t => t.id !== task.id);
        tasks = index;
        saveTasks();
        li.remove();
    })

    noBtn.addEventListener('click',function(){
        confirmBox.remove();
    });

    return confirmBox;
}

// ...........ADDING NEW TASKS...........
button.addEventListener('click',function(){
    if(inputText.value){
        
        let now = new Date();
        let id="Task-" + now.getFullYear()+
                    (now.getMonth()+1).toString().padStart(2,'0')+
                    (now.getDate()).toString().padStart(2,'0')+
                    (now.getHours()).toString().padStart(2,'0')+
                    (now.getMinutes()).toString().padStart(2,'0')+
                    (now.getSeconds()).toString().padStart(2,'0');

        let task = {
            id:id,
            text:inputText.value,
            done:false
        };

        tasks.push(task)

        saveTasks();

        // createTask(task);
        applyView ();

        warning.style.display = 'none';
        inputText.value = '';
    }
    else{
        warning.style.display = 'block';
    }
    
})

// ...........ACCEPTING TASKS WITH ENTER KEY...........
inputText.addEventListener('keydown',function(event){
    if(event.key === 'Enter'){
        button.click();
    }
});

// ...........SEARCH ...........

// function searchTasks(){
//     let filter = searchText.value.toLowerCase();
//     let fiteredTasks = tasks.filter(task =>
//         task.text.toLowerCase().includes(filter)
//     )
//     renderTasks(fiteredTasks);
// }



searchBtn.addEventListener('click',() =>applyView());
    


searchText.addEventListener('input',() =>applyView());
    

