const start = document.getElementById("start");

start.addEventListener(

"click",

function(){

document
.querySelector(".signup")
.scrollIntoView({

behavior:"smooth"

});

}

);



const form =
document
.getElementById(
"signupForm"
);

form.addEventListener(

"submit",

function(e){

e.preventDefault();

let name =
document
.getElementById(
"name"
).value;

let email =
document
.getElementById(
"email"
).value;

let pass =
document
.getElementById(
"password"
).value;

let confirm =
document
.getElementById(
"confirm"
).value;

let result =
document
.getElementById(
"result"
);

if(
pass !== confirm
){

result.innerHTML =
"Passwords Do Not Match";

result.className =
"error";

return;

}

if(
pass.length < 6
){

result.innerHTML =
"Password Too Short";

result.className =
"error";

return;

}

result.innerHTML =
"Signup Successful";

result.className =
"success";

form.reset();

}



);



const dark =
document
.createElement(
"button"
);

dark.innerHTML =
"Dark Mode";

dark.style.position =
"fixed";

dark.style.top =
"20px";

dark.style.right =
"20px";

document.body
.appendChild(
dark
);

dark.addEventListener(

"click",

function(){

document.body
.classList
.toggle(
"dark"
);

}

);