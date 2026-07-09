const link = document.querySelector("a");
link.textContent = ("Mozilla Developer Network");
link.href = "https://developer.mozilla.org";

const sec = document.querySelector("section");
const para = document.createElement("p");
para.textContent = ("Hope you enjoyed the ride");
sec.appendChild(para);

const text = document.createTextNode("- here is it");
const linkPara = document.querySelector("p");
linkPara.appendChild(text);

sec.appendChild(linkPara);
sec.removeChild(linkPara);

para.classList.add("highlight");

