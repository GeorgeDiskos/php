document.getElementById("simplePrint").addEventListener("click", function(){
    let user = {
        name: "george",
        age: 25,
        city: "thessaloniki"
    }

    document.getElementById("screen").textContent = 
    "name: " + user.name + " age: " +  user.age + " city: " + user.city;
});

document.getElementById("oneAtribute").addEventListener("click", function(){
    let input = document.getElementById("input").value;

    let user = {
        name: "george",
        age: 25,
        city: "thessaloniki"
    }

    user.city = input;
    document.getElementById("screen2").textContent = "the new City: " + user.city;
}); 

function sayHello(){
    return "hello";
}

document.getElementById("sayHello").addEventListener("click", function(){

    document.getElementById("screen3").textContent  = sayHello();
});

function add(a,b){
    return a + b;
}

document.getElementById("addition").addEventListener("click", function(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let result = add(num1,num2);

    document.getElementById("screen4").textContent = result;
});

let names = []

document.getElementById("liadd").addEventListener("click" , function(){
    let name = document.getElementById("listitem").value;

    names.push(name);
    showNames();
})

function showNames(){
    let list = document.getElementById("mainlist");
    list.innerHTML = "";

    for (let i = 0; i < names.length; i++){
        let li = document.createElement("li");
        li.textContent = names[i];

        list.appendChild(li);
        list.style.listStyle = "none";
        list.style.paddingLeft = "0";
    }
}

let students = []

document.getElementById("addStudent").addEventListener("click" ,function(){
    let name = document.getElementById("studentName").value;
    let age = Number(document.getElementById("studentAge").value);
    let id = document.getElementById("count").value;
    let grade = document.getElementById("grade").value;

    let student = {
        name: name,
        age: age,
        id: id,
        grade: grade
    }

    students.push(student);
    showStudents();
});

function showStudents(){
    let body = document.getElementById("tablebody");

    body.innerHTML = "";

    for(let i = 0 ; i < students.length ; i++){
        let row = document.createElement("tr");

        let nameCell = document.createElement("td");
        let ageCell = document.createElement("td");
        let idCell = document.createElement("td");
        let gradeCell = document.createElement("td");

        nameCell.textContent = students[i].name;
        ageCell.textContent = students[i].age;
        idCell.textContent = students[i].id;
        gradeCell.textContent = students[i].grade;

        row.appendChild(nameCell);
        row.appendChild(ageCell);
        row.appendChild(idCell);
        row.appendChild(gradeCell);

        body.appendChild(row);
    }
}