let input = document.querySelector("input")
let msg = document.querySelector("#msg")
input.addEventListener("input", function(){
    // console.log(input.value.length);
    let count=input.value.length
    if(count >= 20){
        msg.textContent=20 - count
        msg.style.color="red"
    }else{
        msg.textContent=count
        msg.style.color="black"
    }

})