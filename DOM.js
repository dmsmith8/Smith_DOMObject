const myDiv = document.getElementById("myDiv");
let count = 0;
const body = document.getElementById("body");

let heading = document.createElement("h1");
myDiv.appendChild(heading);
heading.textContent = "Welcome to DOM Homework";
heading.setAttribute("class", "highlight");
highlighter = document.getElementsByClassName("highlight")[0];
highlighter.style.backgroundColor = "red";

let paragraph = document.createElement("p");
myDiv.appendChild(paragraph);
paragraph.textContent = "This is your first DOM homework assignment";

let unordered = document.createElement("ul");
myDiv.appendChild(unordered);
let list1 = document.createElement("li");
let list2 = document.createElement("li");
let list3 = document.createElement("li");
unordered.appendChild(list1);
unordered.appendChild(list2);
unordered.appendChild(list3);
list1.textContent = "Family";
list2.textContent = "Is";
list3.textContent = "Everything";

let button = document.createElement("input");
body.appendChild(button);
button.type = "button";
button.value = "Add new list item";

button.addEventListener("click", function () {
    count++;
    let newlist = document.createElement("li");
    function getNewColor() {
        let symbols = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
        color += symbols[Math.floor(Math.random() * 16)];
        }
        newlist.style.background = color;
    }
    unordered.appendChild(newlist);
    newlist.textContent = "New list item " + count;
    getNewColor();
});

myDiv.addEventListener("click", function () {
    let symbols = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
        color += symbols[Math.floor(Math.random() * 16)];
        }
        myDiv.style.background = color;
});