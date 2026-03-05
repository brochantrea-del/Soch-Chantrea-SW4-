/*
function addSubject(){
    var subject = document.getElementById("subject").value;
    if(subject==""){
        alert("Please input your Subject!");
    } else{
    var li = document.createElement("li");

        // li.textContent = subject
    li.className= "list-item";
    var span = document.createElement("span");
    span.textContent = subject;
    span.className="subjcet-text";

    var editBtn=document.createElement("button");
    // create_Name on button 
    editBtn.textContent = "Edit";
    editBtn.onclick = function(){
        var newSubject=prompt("Edit Subject: ", span.textContent)
        if(newSubject!=null &&newSubject != " "){
            span.textContent = newSubject;
        }
    };
    // create element button delete
    var deleteBtn=document.createElement("button");
    deleteBtn.textContent="Delete";
    deleteBtn.onclick=function(){
        if(confirm("Do you want to delete this subject?")){
            li.remove();
        }
    }
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    document.getElementById("listsubject").appendChild(li);
    document.getElementById("subject").value="";
    }
}*/
function addSubject() {
  var subject = document.getElementById("subject").value.trim();
  var listSubject = document.getElementById("subject");

  if (subject === "") {
    alert("Please Enter Your Subject!");
    return;
  } else {
    if (isDuplicate(subject)) {
      alert("This subject already exists!");
      listSubject.focus();
      listSubject.value = "";
      return;
    }

    var li = document.createElement("li");
    li.className = "list-item";

    var span = document.createElement("span");
    span.textContent = subject;

    var editBtn = document.createElement("button");
    var deleteBtn = document.createElement("button");
    editBtn.textContent = "EDIT";
    deleteBtn.textContent = "DELETE";

    editBtn.onclick = function () {
      var newSubject = prompt("Edit subject: ", span.textContent);
      if (newSubject != null && newSubject.trim() !== "") {
        if (isDuplicate(newSubject)) {
          alert("This subject already exists!");
          return;
        }
        span.textContent = newSubject;
      }
    };

    deleteBtn.onclick = function () {
      if (confirm("Are you sure you want to delete this subject?")) li.remove();
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("listsubject").appendChild(li);
    document.getElementById("subject").value = "";
  }
}

function isDuplicate(subject) {
  var listItems = document.querySelectorAll("#listsubject li span");
  for (var i = 0; i < listItems.length; i++) {
    if ( listItems[i].textContent.toLowerCase() === subject.toLowerCase().trim() ) {
      return true;
    }
  }
  return false;
}
