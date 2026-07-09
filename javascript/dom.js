
const container = document.querySelector("#container");

const redText = document.createElement("p");
redText.textContent = "Hey I'm red!";
redText.style.color = "red";
container.append(redText);

const blueText = document.createElement("h3");
blueText.textContent = "Hey I'm blue!";
blueText.style.color = "blue";
container.append(blueText);

const box = document.createElement("div");
container.append(box);
box.setAttribute("style","border : 1px solid black ; background-color : pink");

const oneInsideBox = document.createElement("h1");
oneInsideBox.textContent = "Iam inside div";
box.append(oneInsideBox);

const twoInsideBox = document.createElement("p");
twoInsideBox.textContent = "ME TOO!";
box.append(twoInsideBox);

// -----------------------------------------
const btn = document.querySelector("#btn");
btn.addEventListener("click",function(e){
    console.log(e)
    e.target.style.background = "red"
})


