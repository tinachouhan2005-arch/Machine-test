const cl = console.log;

const stdForm = document.getElementById('stdForm');
const stdList = document.getElementById('stdList');
const fname = document.getElementById('fname')
const lname = document.getElementById('lname')
const email = document.getElementById('email')
const contact = document.getElementById('contact')
const addBtn = document.getElementById('addBtn')
const updateBtn = document.getElementById('updateBtn')

let stdArr = [
    {
        fname:"Johan",
        lname:"Deo",
        email: "johan@gmail.com",
        contact:2345679324,
        id:"45"
    },
    {
        fname:"Apr",
        lname:"Johan",
        email: "apr@gmail.com",
        contact: 2345674567,
        id:"67"    
    },
    {
        fname:"Feb",
        lname:"Johan",
        email:"feb@gmail.com",
        contact:3456781223,
        id:"89"
    },
    {
        fname:"Sunny",
        lname:"Johan",
        email:"sunny@gmail.com",
        contact:9876542453,
        id:"21"
    }
]
//create
function onstdAdd (eve){
    eve.preventDefault()
    let stdObj={
        fname:fname.value,
        lname:lname.value,
        email:email.value,
        contact:contact.value,
        id:Date.now().toString()
    }
    stdArr.push(stdObj)
    stdForm.reset()
    cl(stdObj.fname, stdObj.lname, stdObj.email, stdObj.contact)
    createstdList(stdArr)
}


//read
function createstdList (arr){
    let result = ``

    arr.forEach((stdArr, i)=>{
        result += `
             <tr id=${stdArr.id}>
                                    <td>${i + 1}</td>
                                    <td>${stdArr.fname}</td>
                                    <td>${stdArr.lname}</td>
                                    <td>${stdArr.email}</td>
                                    <td>${stdArr.contact}</td>
                                    <td onClick="editStd(this)" class="text-center"><i class="fa-solid fa-2x fa-pen-to-square text-primary" role="button"></i></td>
                                    <td onClick="deleteStd(this)" class="text-center"><i class="fa-solid fa-2x fa-trash text-danger" role="button"></i></td>
                                </tr>`

    })
    stdList.innerHTML = result

}
createstdList(stdArr)

//delete
function deleteStd(eve){
    let deleteId = eve.closest('tr').id

    let getConformation = confirm(`Are you sure, you want to remove with id ${deleteId}`)
    if(getConformation){
        let getIndex = stdArr.findIndex(t => t.id === deleteId)
        stdArr.splice(getIndex, 1)
        eve.closest('tr').remove()
        let tds = [...document.querySelectorAll('#stdList tr td:first-child')]
        cl(tds)
        tds.forEach((td, i)=>{
            td.innerHTML = i + 1
        })
    }

}

//edit 
function editStd (eve){
    let editId = eve.closest('tr').id

    let editObj = stdArr.find(t => t.id === editId)
        fname.value = editObj.fname
        lname.value = editObj.lname
        email.value = editObj.email
        contact.value = editObj.contact

        addBtn.classList.add('d-none')
        updateBtn.classList.remove('d-none')
        updateBtn.setAttribute('data-edit-id',editId)  
}

//update

function onupdate(){
    let updateId = this.getAttribute('data-edit-id')
    this.removeAttribute('data-edit-id')

    let updateObj ={
        fname: fname.value,
        lname: lname.value,
        email:email.value,
        contact:contact.value,
        id:updateId,
    }
    let getIndex = stdArr.findIndex(t => t.id === updateId)
    stdArr[getIndex] = updateObj

    let tr = 
        document.getElementById(updateId).children;
        cl(tr)

        tr[1].innerHTML = updateObj.fname,
        tr[2].innerHTML = updateObj.lname,
        tr[3].innerHTML = updateObj.email,
        tr[4].innerHTML = updateObj.contact,
        stdForm.reset()
        updateBtn.classList.add('d-none')
        addBtn.classList.remove('d-none')
}


stdForm.addEventListener('submit',onstdAdd)
updateBtn.addEventListener('click',onupdate)