function switchOn() {
  document.getElementById("img1").setAttribute("src", "bulbon.gif")
  console.log("Button 1 has been called")
}

function switchOff() {
  document.getElementById("img1").setAttribute("src", "bulboff.gif")
  console.log("Button 2 has been called")
}