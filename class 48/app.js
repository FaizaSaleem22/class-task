localStorage.setItem("name", "Faiza")
localStorage.setItem("fName", "Saleem")
localStorage.setItem("mName", "Amna")
var name = localStorage.getItem("name")
var fName = localStorage.getItem("fName")
var mName = localStorage.getItem("mName")
document.getElementById("name").innerHTML= `Name: ${name}`
document.getElementById("fName").innerHTML= `Father Name: ${fName}`
document.getElementById("mName").innerHTML= `Mother Name: ${mName}`