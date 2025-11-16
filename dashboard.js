let user = JSON.parse(localStorage.getItem("user"));
if (!user) {
    alert("You are not logged in! Redirecting to login page...");
    window.location.href = "index.html";
} else {
    document.getElementById("welcomeMessage").innerText = `Hello, ${user.name}!`;
}


document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("user");
    alert("You have been logged out!");
    window.location.href = "index.html";
});


var list = document.getElementById("list");
var todo = document.getElementById("todo");

function addTodo() {
    if (todo.value == "") {
        alert("List can't empty")
    } else {
        list.innerHTML += `<li> 
  <input type='text' class="white" value= '${todo.value}' disabled/>
   <button onclick ='deleteTodo(event)' class="red"> Delete </button>
   <button onclick = 'editTodo(event)' class="green"> Edit </button>
   </li>`;

        todo.value = "";
    }
}

function addTodoEnter(event) {
    if (event.code === "Enter") {
        addTodo();
    }
}

function deleteAll() {
    list.innerHTML = "";
}

function editTodo(event) {
    var input = event.target.parentNode.childNodes[1];
    input.setAttribute("class", "focus-input");
    input.disabled = false;
    input.focus();
    event.target.innerHTML = "Update";
    event.target.setAttribute("onclick", "updateTodo(event)");
}


function updateTodo(event) {
    var input = event.target.parentNode.childNodes[1];
    input.setAttribute("class", "white");
    input.disabled = true;
    event.target.innerHTML = "Edit";
    event.target.setAttribute("onclick", "editTodo(event)")
}

function deleteTodo(event) {
    event.target.parentNode.remove();
}




