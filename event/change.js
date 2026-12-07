let h1=document.querySelector("h1")
let color=document.querySelector("select")
color.addEventListener("change",function(data){
    console.log(data.target.value);
    h1.textContent=`You Selected ${data.target.value} Color`
})