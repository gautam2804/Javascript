
let form=document.querySelector("form")
let main=document.querySelector("#profile")
let input=document.querySelectorAll("input")
form.addEventListener("submit",function(data){
    data.preventDefault();
    let card=document.createElement("div")
    card.classList.add("card")
    let img=document.createElement("img")
    img.classList.add("card-img-top")
    img.setAttribute("src",input[0].value)
    let cardBody=document.createElement("div")
    cardBody.classList.add("card-body")
    let h5=document.createElement("h5")
    h5.classList.add("card-title")
    h5.textContent=input[1].value
    cardBody.appendChild(h5)
    main.append(card)
    card.appendChild(img)
    card.appendChild(cardBody)
})
/*

  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>

*/