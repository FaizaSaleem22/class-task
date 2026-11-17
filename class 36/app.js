function submit() {
    var title = document.getElementById("title")
    var description = document.getElementById("description")
    var postCard = document.getElementById("postCard")
    postCard.innerHTML = `
    <div class="card"> 
        <div class="card-header">
            @blog
         </div>
        <div class="card-body">
            <figure>
                <blockquote class="blockquote">
                    <p>A well-known quote, contained in a blockquote element.</p>
                </blockquote>
                <figcaption class="blockquote-footer">
                    Someone famous in <cite title="Source Title">Source Title</cite>
                </figcaption>
            </figure>
                            </div>
                            <div class=" ms-auto">
                                <button class="btn bgColor text-light postBtn px-4 m-2">Edit</button>
                            <button class="btn bg-danger text-light  m-2">Delete</button>
                            </div>
                        </div>`

}