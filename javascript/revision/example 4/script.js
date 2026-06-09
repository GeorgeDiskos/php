document.getElementById("check").addEventListener("click",function(){
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(function(response){
            return response.json();
        })
        .then(function(data){
            let list = document.createElement("ul");
            let input = document.getElementById("input").value;

            list.innerHTML = "";

            for(let i = 0 ; i < data.length; i++){
                if(data[i].name.includes(input)){
                    let li = document.createElement("li");
                    li.textContent = data[i].name;
                    list.appendChild(li)
                }
            }

            document.getElementById("screen").appendChild(list);


        })

        let randombg = "#" + Math.floor(Math.random()*10000).toString(16);
        document.body.style.background = randombg;
})