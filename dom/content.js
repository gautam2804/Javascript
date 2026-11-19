// let h1 = document.querySelector("h1")
// // let h1 = document.getElementById("h1") //dom
// // let h1 = document.getElementsByClassName("h1")
// // h1.innerText="Text change by innerText props"
// // h1.textContent="Text change by textContent props"
// h1.innerHTML="<i>Bold Text change</i>"
// console.dir(h1);
// let h1= document.createElement("h1")
// h1.textContent="h1 by Create element"
// document.body.append(h1) document object model
//document. use 1) getElemntById 2)getElemntsByClassName 3)querySelector
let h1=document.querySelector("#heading")
h1.textContent = "<strike>Change Text by TextContent</strike>"; // innerHTML //innerText //textContent
h1.innerHTML="<strike>Change Text by TextContent</strike>"
let p=document.querySelector("p")
p.innerHTML="<u> Para change with underline</u>"