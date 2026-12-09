let inp=document.querySelector("#inp")
let btn=document.querySelector("#btn")
let ul=document.querySelector("ul")
btn.addEventListener("click",function(){
    let li=document.createElement("li")
    li.textContent=inp.value
    ul.appendChild(li)
})
ul.addEventListener("click",function(data){
    data.target.classList.toggle("lt")
    
})
