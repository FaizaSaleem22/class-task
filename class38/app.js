var p1 = document.getElementById("profile1")
var p2 = document.getElementById("profile2")
var p3 = document.getElementById("profile3")

var student1 = {
    img:"https://www.shutterstock.com/image-photo/portrait-headshot-confident-positive-woman-260nw-2734807251.jpg",
    name:"Amna", 
    email:"amna@gmail.com",
    course: ["GD", "WAD","VCC"],
    address:{
        city: "karachi",
        country:"Pakistan"
    },
    roll: 1234

}
// to delete key
console.log(student1);
// delete student1.roll
console.log(student1);

p1.innerHTML=`
<div class="card mb-3" style="max-width: 540px;">
<div class="row g-0">
  <div class="col-md-4">
    <img src="${student1.img}" class="img-fluid rounded-start" alt="...">
  </div>
  <div class="col-md-8">
    <div class="card-body">
      <h5 class="card-title">SIT</h5>
      <p class="card-text">
      Name: ${student1.name} <br>
      Email:  ${student1.email} <br>
      Course:  ${student1.course[0]}<br>
      Address: <br>
        &ensp; City:  ${student1.address.city}<br>
        &ensp; Country: ${student1.address.country}<br>
      </p>
    </div>
  </div>
</div>
</div>
`

var student2 = {
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVh4pr_wcOS92QKq75sJsADL4zeGcFXeq8HsCuXx90u6FuDfSvWm-sj9H5&s=10",
    name:"Bushra", 
    email:"bushra@gmail.com",
    course: ["GD", "WAD","VCC"],
    address:{
        city: "Lahore",
        country:"Pakistan"
    }

}

p2.innerHTML=`
<div class="card mb-3" style="max-width: 540px;">
<div class="row g-0">
  <div class="col-md-4">
    <img src="${student2.img}" class="img-fluid rounded-start" alt="...">
  </div>
  <div class="col-md-8">
    <div class="card-body">
      <h5 class="card-title">SIT</h5>
      <p class="card-text">
      Name: ${student2.name} <br>
      Email:  ${student2.email} <br>
      Course:  ${student2.course[1]}<br>
      Address: <br>
        &ensp; City:  ${student2.address.city}<br>
        &ensp; Country: ${student2.address.country}<br>
      </p>
    </div>
  </div>
</div>
</div>
`

var student3 = {
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9zTgSErNC24Tt_mEsC6xiR4LrIeLZaUW8jEAQDekLVM41dwtmZCAz-kOd&s=10",
    name:"Saima", 
    email:"saima@gmail.com",
    course: ["GD", "WAD","VCC"],
    address:{
        city: "Quetta",
        country:"Pakistan"
    }

}

p3.innerHTML=`
<div class="card mb-3" style="max-width: 540px;">
<div class="row g-0">
  <div class="col-md-4">
    <img src="${student3.img}" class="img-fluid rounded-start" alt="...">
  </div>
  <div class="col-md-8">
    <div class="card-body">
      <h5 class="card-title">SIT</h5>
      <p class="card-text">
      Name: ${student3.name} <br>
      Email:  ${student3.email} <br>
      Course:  ${student3.course[2]}<br>
      Address: <br>
        &ensp; City:  ${student3.address.city}<br>
        &ensp; Country: ${student3.address.country}<br>
      </p>
    </div>
  </div>
</div>
</div>
`