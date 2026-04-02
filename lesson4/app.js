let input = document.getElementById("input")
let btn = document.getElementById("btn")
let text = document.getElementById("text")

btn.onclick = function(){
   let data = input.value.trim()
//    text.innerHTML = data
if(data > 6){
    text.innerHTML = "6 dan chon"
    text.style.background = "green"   
    text.style.height = "200px"
    text.style.display = "flex"
    text.style.justifyContent = "center"
    text.style.alignItems = "center"
    }else if(data < 6) {
     text.innerHTML = "6dan kichine"
    text.style.background = "blue"
    text.style.height = "200px"
    text.style.display = "flex"
    text.style.justifyContent = "center"
    text.style.alignItems = "center"
    text.style.borderRadius = "100px"
    }else if(data = 6) {
     text.innerHTML = "6 ga barabar"
    text.style.background = "blue"
    text.style.height = "200px"
    text.style.width = "200px"
    text.style.display = "flex"
    text.style.justifyContent = "center"
    text.style.alignItems = "center"
    text.style.borderRadius = "900%"
    }
}

                