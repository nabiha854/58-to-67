// ===========================
// Question 1
// ===========================

// i
var mainContent = document.getElementById("main-content");
console.log(mainContent);

// ii
console.log("Child Elements of main-content");

for (var i = 0; i < mainContent.children.length; i++) {
    console.log(mainContent.children[i]);
}

// iii
var render = document.getElementsByClassName("render");

console.log("Render Elements");

for (var i = 0; i < render.length; i++) {
    console.log(render[i].innerHTML);
}

// iv
document.getElementById("first-name").value = "Nabiha";

// v
document.getElementById("last-name").value = "Mirza";
document.getElementById("email").value = "nabiha@gmail.com";



// ===========================
// Question 2
// ===========================

// i
var formContent = document.getElementById("form-content");

console.log("Node Type of form-content");
console.log(formContent.nodeType);


// ii
var lastName = document.getElementById("lastName");

console.log("Node Type of lastName");
console.log(lastName.nodeType);

console.log("Child Node");
console.log(lastName.firstChild.nodeType);


// iii
lastName.firstChild.nodeValue = "Last Name : Mirza";


// iv
var main = document.getElementById("main-content");

console.log("First Child");
console.log(main.firstChild);

console.log("Last Child");
console.log(main.lastChild);


// v
console.log("Next Sibling");
console.log(lastName.nextElementSibling);

console.log("Previous Sibling");
console.log(lastName.previousElementSibling);


// vi
var email = document.getElementById("email");

console.log("Parent Node");
console.log(email.parentNode);

console.log("Node Type");
console.log(email.nodeType);