class Employee{
    constructor(name,depsrtment){
        this.name = name;
        this.department = depsrtment;
    }
}

document.getElementById("name").addEventListener("input",function(){
    let name = document.getElementById("name").value;

    if(name.includes("admin")){
        document.getElementById("nameerror").textContent = "Name: admin not allowed";
    }
})

document.getElementById("submit").addEventListener("click",function(){
    let name = document.getElementById("name").value;
    let department = document.getElementById("department").value;
    let emp1 = new Employee(name,department);


    document.getElementById("screen").textContent = "New user added Name: "+ emp1.name + " department: " + emp1.department;
})