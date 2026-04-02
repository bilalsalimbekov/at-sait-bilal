function sendName() {
  let name = document.getElementById("nameInput").value;
  let result = document.getElementById("result");

  if (name === "") {
    result.innerText = "Атыңды жаз";
    result.style.color = "red";
  } else {
    result.innerText = "Салам, " + name + "";
    result.style.color = "green";
  }
}