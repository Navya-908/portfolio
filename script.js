console.log("Hello Navya!")
alert("Welcome to My Portfolio")
let name="Navya";
let age=23;
let city="Hyderabad";

console.log("Name:",name);
console.log("Age:",age);
console.log("City:",city);
let button=document.getElementById("resumeBtn");

button.addEventListener("click",function () {
    alert("Resume download will start soon!");
    document.body.style.backgroundColor="#d1f7ff";
});
let heading=document.getElementById("heading");

heading.innerHTML="Hello,I'm Navya Revu";
heading.style.color="blue";
heading.style.fontSize="45px";

let role=document.getElementById("role");
role.innerHTML="Frontend Web Developer";

button.innerHTML="View Resume";


document.body.style.backgroundColor="#f5f5f5";

const roles= [
    "Frontend Web Developer",
    "HTML & CSS Developer",
    "JavaScript Learner",
    "Python Programmer"
];

let index=0;
setInterval(() =>{
    document.getElementById("role").textContent=roles[index];
    index++;

    if (index===roles.length) {
        index=0;
    }
},2000);