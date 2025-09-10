function addTask(){
   name=taskname.value
     phone=taskphone.value
    console.log(name);
     console.log(phone);
    if(name==''|| phone=='' ){
        alert('please fill the form')
    }else if(phone.length!==10){
        alert('Phone Number is Incorrect')
    }
    else{
     //add to list
     let li=document.createElement('li')
     li.innerHTML=`
     <div class="  ">
     <img class="" src="https://cdn-icons-png.flaticon.com/128/4315/4315445.png" width="30px" height="30px" alt="">
      ${name} - ${phone}
      <button class="btn " onclick="editTask(this)"><img  class="" src="https://cdn-icons-png.flaticon.com/128/3756/3756600.png" width="30px" height="30px" alt=""></button> 
      <button class="btn " onclick="deletTask(this)"><img  class="" src="https://cdn-icons-png.flaticon.com/128/14464/14464813.png" width="30px" height="30px" alt=""></botton>
      </div>`
     taskList.appendChild(li)
     taskname.value=""
     taskphone.value=""
    }
}
function editTask(button){
    console.log(button);
    li=button.parentNode
    console.log(li);
    console.log(li.childNodes[2]);
    currentText=li.childNodes[2].textContent
    console.log(currentText);
    // prompt("enter task" ,currentText)
    // prompt("Enter")
    newText=prompt("enter task" ,currentText)
    if(newText){
        li.childNodes[2].textContent=newText
    }
}
function deletTask(button){
    console.log(button);
    console.log(button.closest("li"));
    let li=button.closest("li")
    li.remove()
}