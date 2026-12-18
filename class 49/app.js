document.addEventListener("DOMContentLoaded" , () =>{
    Swal.fire({
      title: "Enter your name",
      input: "text",
      inputPlaceholder: "Enter your name"
    }).then((result) => {
        if(result.isConfirmed){
            userName = result.value
        }
    });
    });
    
    var cardBg
    function applyImg(src){
        cardBg = src
        var bgImg = document.getElementsByClassName("bgImg")
        for(var i = 0; i< bgImg.length; i++){
            bgImg[i].className="bgImg"
        }
        event.target.classList.add("selected")
    }
    function renderPost(){
        let allPosts = JSON.parse(localStorage.getItem("posts"))
        postCard.innerHTML = ""
        for(let i=allPosts.length-1; i>=0; i--){
            postCard.innerHTML += `
            <div class="card mt-3"> 
                <div class="card-header bgColor text-light">
                    <p>@${userName}</p>
                </div>
        
                <div style="background-image:url(${allPosts[i].cardBg})" class="card-body">
                    <figure>
                        <blockquote class="blockquote">
                            <p>${allPosts[i].title}</p>
                        </blockquote>
                        <figcaption class="">
                            <p>${allPosts[i].description}</p>
                        </figcaption>
                    </figure>
                </div>
                <div class=" ms-auto">
                    <button class="btn text-light postBtn px-4 m-2 fw-medium" onclick="EditPost()">Edit</button>
                    <button class="btn deleteBtn text-light  m-2 fw-medium" onclick="deletePost()">Delete</button>
                </div>
            </div>
            `

        }
       

    }
    function submit() {
        var title = document.getElementById("title")
        var description = document.getElementById("description")
        var postCard = document.getElementById("postCard")
        if(title.value.trim() && description.value.trim()){
            var allPosts = localStorage.getItem("posts") || []
            var postObj={
                        img: cardBg,
                        title : title.value,
                        description : description.value
                    }
                    allPosts.push(postObj)
                    localStorage.setItem("posts",JSON.stringify(allPosts))
                    
           renderPost() 
        
        }
        else{
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Title & description can't be empty",
            });
        }
       
    }
    
    function deletePost(){
        var card = event.target.parentNode.parentNode
        card.remove()
    }
    
    function EditPost(){
        var card = event.target.parentNode.parentNode
        var title = card.children[1].children[0].children[0].children[0].innerText
        var description = card.children[1].children[0].children[1].children[0].innerText
        document.getElementById("title").value = title
        document.getElementById("description").value = description
        card.remove()
    }

    // function store(){
    //     var title = document.getElementById("title")
    //     var description = document.getElementById("description")
    //     var postCard = document.getElementById("postCard")
    //     var storage= JSON.parse(localStorage.getItem("data"))
        
    //     if(!storage){
    //         storage=[]
    //     }
    //     var data={
    //         title : title.value,
    //         description : description.value
    //     }
    //     storage.push(data)
    //     console.log(storage);
    //     localStorage.setItem("data",JSON.stringify(storage))
    //     var localData = localStorage.getItem("data")
    //     console.log(localData);
    //     console.log(JSON.parse(localData).title);
    //     console.log(JSON.parse(localData).description);
    //     for(var i=0 ; i< localData.length ; i++){
        
    //     }
    //     title.value=""
    //     description.value=""
    // }