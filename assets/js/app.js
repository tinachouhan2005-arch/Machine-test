const cl = console.log

const todoInput = document.getElementById('todoInput')
const todoform = document.getElementById('todoform')
const todoList = document.getElementById('todoList')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')

let todosArr =[
   
    {
        todoItem : "DSA",
        todoId:"12"
    },
    {
        todoItem :"CSS",
        todoId:"13"
    } ,
    {
        todoItem :"Javascript",
        todoId :"55"
    },
]

function onTodoAdd(eve){
    eve.preventDefault()
    let todoObj ={
        todoItem: todoInput.value,
        todoId : Date.now().toString()
    }
    todosArr.push(todoObj)
    todoform.reset()
    cl(todoObj.todoItem)
    read(todosArr)
}

function read(arr){
    let result = ``
    arr.forEach(ele => {
        result +=
        `<li class="list-group-item d-flex justify-content-between align-items-center" id=${ele.todoId}>
            <strong>${ele.todoItem}</strong>
            <div>
                <i onclick="editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                <i onclick="deleteBtn(this)" class="fa-solid fa-trash-can fa-2x  text-danger" role="button" ></i>
            </div>
        </li>`
        
    });
    
    todoList.innerHTML = result
}
read(todosArr)
function deleteBtn(ele){
    let remove_Id = ele.closest('li').id;
    let getConfirmation = confirm(`Are you sure, you want to remove todo with id ${remove_Id}`)
    if(getConfirmation){
        let getIndex = todosArr.findIndex(t=> t.todoId === remove_Id);
        todosArr.splice(getIndex, 1)

        ele.closest('li').remove()
    }
    
}


function editTodo(ele){
    let edit_Id = ele.closest('li').id
    cl(edit_Id)
    update_Id = edit_Id
    let edit_Obj = todosArr.find(t => t.todoId === edit_Id);
    cl(edit_Obj)

    todoInput.value = edit_Obj.todoItem
    
    updateTodoBtn.classList.remove('d-none')
    addTodoBtn.classList.add('d-none')
}

function onupdateTodoBtn(){
    
    let update_Obj = todosArr.find(ele => ele.todoId === update_Id)
    

    if(update_Obj.todoItem !== todoInput.value){
        update_Obj.todoItem === todoInput.value
    }

    document.getElementById(update_Id).querySelector('strong').innerText=todoInput.value
    todoform.reset()
    addTodoBtn.classList.remove('d-none')
    updateTodoBtn.classList.add('d-none')
  
    
}

 todoform.addEventListener('submit', onTodoAdd)
 updateTodoBtn.addEventListener('click', onupdateTodoBtn) 