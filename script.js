let btn = document.getElementById("btn");
let output = document.getElementById("output");

let count = 1;
function PromiseAPI1 (){
    return new Promise ((resolve, reject) => {
        let result = [];
        output.innerHTML += "<br><h2>Posts</h2>";
        setTimeout(() => {
            fetch("https://dummyjson.com/posts")
            .then(response => {
                if(!response.ok){
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then((data) => {
                console.log(data);
                result = data.posts;
                result.forEach((element) => {
                    output.innerHTML += `
                    <div class="card">
                        <p>id: ${element.id}</p>
                        <p>Title: ${element.title}</p>
                        <p>Body: ${element.body}</p>
                        <p>User ID: ${element.userId}</p>
                        <p>Tags: ${element.tags}</p>
                        <p>Reactions: ${element.reactions.likes} likes, ${element.reactions.dislikes} dislikes</p>
                        <p>Views: ${element.views}</p>
                    </div>
                    `
                })
                resolve(true);
            })
            .catch(err => console.log(err));
        },1000);
        
    })  
}

function PromiseAPI2 () {
    return new Promise ((resolve,reject) => {
        let product = [];
        setTimeout(() => {
            fetch("https://dummyjson.com/products")
            .then((response) => {
                if(!response.ok){
                    throw new Error("Network error, try again later");
                }
                return response.json();
            })
            .then((data) => {
                console.log(data);
                product = data.products;
                output.innerHTML += "<br><h2>Products</h2>";
                product.forEach((element) => {
                    output.innerHTML += `
                    <div class="card">
                        <p>id: ${element.id}</p>
                        <p>Title: ${element.title}</p>
                        <p>Description: ${element.description}</p>
                        <p>Category: ${element.category}</p>
                        <p>Price: ${element.price}</p>
                        <p>Brand: ${element.brand}</p>
                        <p>Availability Status: ${element.availabilityStatus}</p>
                    </div>
                    `
                });
                resolve(true);
            })
            .catch((err) => console.log(err));
        },2000);
    })
}

function PromiseAPI3 () {
    return new Promise ((resolve,reject) => {
        let todo = [];
        setTimeout(() => {
            fetch("https://dummyjson.com/todos")
            .then((response) => {
                if(!response.ok){
                    throw new Error("Network error, try again later");
                }
                return response.json();
            })
            .then((data) => {
                console.log(data);
                todo = data.todos;
                output.innerHTML += "<br><h2>Todos</h2>";
                todo.forEach((element) => {
                    output.innerHTML += `
                    <div class="card">
                        <p>id: ${element.id}</p>
                        <p>Completed: ${element.completed}</p>
                        <p>todo: ${element.todo}</p>
                        <p>userId: ${element.userId}</p>
                    </div>
                    `
                });
                resolve(true);
            })
            .catch((err) => console.log(err));
        },3000);
    })
}

btn.addEventListener('click', () => {
    PromiseAPI1()
    .then(res => {
        if(res) return PromiseAPI2();
    })
    .then(res => {
        return PromiseAPI3();
    })
    .catch(err => console.log(err));
});