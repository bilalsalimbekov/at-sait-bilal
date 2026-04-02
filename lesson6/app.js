let input = document.getElementById("input")
let today = document.getElementById("today")
let after = document.getElementById("after")
let todaylist = document.getElementById("todaylist")
let futurelist = document.getElementById("futurelist")

function abbtask(list){
    let inputText = input.value.trim()
    let tasKItem = document.createElement("li")
    tasKItem.innerHTML = `
    <input type="checkbox">${inputText} <button class="remove">remove</button> `
    list.appendChild(tasKItem)
    input.value = ""
}

today.addEventListener("click", function() {
    abbtask(todaylist)
})
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('remove')) {
    e.target.parentElement.remove();
  }
});
