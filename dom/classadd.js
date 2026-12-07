// let h1=document.querySelector("h1");
// console.log(h1);

// h1.style.color="red";
// h1.style.backgroundColor="yellow";
// h1.classList.add("test")
// h1.classList.toggle("test") // 

// ################
// event handler

let h1=document.querySelector("h1")

let p = document.querySelector("p")

h1.addEventListener("click",function(){
    h1.style.color="red"
})
p.addEventListener("dblclick",function(){
    p.style.color="green"
})

//  