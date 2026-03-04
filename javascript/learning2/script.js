document.getElementById("check").addEventListener("click", function(){
    const  age = Number(document.getElementById("input").value);

    if (age > 18){
        document.getElementById("result").textContent = "adult";
        document.getElementById("result").style.background = "green";
        document.getElementById("input").style.background = "green";
    }else {
        document.getElementById("result").textContent = "not adult";
        document.getElementById("result").style.background = "red";
        document.getElementById("input").style.background = "red";
    }
});


document.getElementById("check grade").addEventListener("click", function(){
    const grade = Number(document.getElementById("input grade").value);
    if(grade != ""){
    if (grade == 20 ){
        document.getElementById("grade result").textContent = "super";
    } else if(grade >= 18 && grade < 20){
         document.getElementById("grade result").textContent = "A+";
    } else if(grade >= 15 && grade < 18){
        document.getElementById("grade result").textContent = "B+";
    } else if(grade >= 10 && grade < 15){
        document.getElementById("grade result").textContent = "C+";
    }else {
         document.getElementById("grade result").textContent = "F";
    }
    }else {
        alert("no input");
    }
});

document.getElementById("check log in").addEventListener("click", function(){
    const username = String(document.getElementById("username").value);
    const password = String(document.getElementById("password").value);
    const loginMessage = document.getElementById("result log in");

    if(username === "george" && password === "1234"){
        loginMessage.textContent = "Log in succes"
        loginMessage.style.background = "green"
        loginMessage.style.color = "white"
    }else{
        loginMessage.textContent = "Log in failed"
        loginMessage.style.background = "red"
        loginMessage.style.color = "white"
    }
}); 


document.getElementById("+").addEventListener("click", function(){
    const num1 = Number(document.getElementById("num 1").value);
    const num2 = Number(document.getElementById("num 2").value);

    const result = num1 + num2;

    document.getElementById("screen").textContent = result;
});

document.getElementById("-").addEventListener("click", function(){
    const num1 = Number(document.getElementById("num 1").value);
    const num2 = Number(document.getElementById("num 2").value);

    const result = num1 - num2;

    document.getElementById("screen").textContent = result;
});

document.getElementById("*").addEventListener("click", function(){
    const num1 = Number(document.getElementById("num 1").value);
    const num2 = Number(document.getElementById("num 2").value);

    const result = num1 * num2;

    document.getElementById("screen").textContent = result;
});

document.getElementById("/").addEventListener("click", function(){
    const num1 = Number(document.getElementById("num 1").value);
    const num2 = Number(document.getElementById("num 2").value);

    if(num2 != 0){
        const result = num1 / num2;
        document.getElementById("screen1").textContent = result;
    }else {
         document.getElementById("screen1").textContent ="second number must different to 0";
    }
});


document.getElementById("verify").addEventListener("click", function(){
    const answer = Number(document.getElementById("answer").value);

    if (answer != ""){
    if(answer == 2){
        document.getElementById("screen2").textContent = "you are human";
    }else{
        document.getElementById("screen2").textContent = "access denied";
    }
    }else{
        document.getElementById("screen2").textContent = "give an anwer";
    }

});

document.getElementById("count").addEventListener("click", function(){
    let count = " ";

    for (let i = 0 ; i <= 10 ; i++){
        count  = count + i + " " ;
        document.getElementById("screen3").textContent = count;
    }
});

const user = {
    name: "george",
    email: "george@email.com",
    points: 150,
    premium: false
};

document.getElementById("check-user").addEventListener("click", function(){
    document.getElementById("object-screen").textContent = user.name;
});

const mycar = {};

document.getElementById("submitBtn").addEventListener("click", function(){
    const model = String(document.getElementById("model").value);
    const km = Number(document.getElementById("km").value);
    let screen = document.getElementById("displayArea");
    mycar.modelName = model;
    mycar.kilometers = km;

    if ( km > 10000){
        mycar.serviceReadey = true;
    }else  mycar.serviceReadey = false;

    screen.textContent = `Model ${mycar.modelName} had ${mycar.kilometers}km. Service ${mycar.serviceReadey}`;
});

const ACTIVE = "active";
const CLOSED = "closed";

const wallet = {
    owner: "",
    balance: 100,
    walletStatus: ACTIVE,

    withDraw(amount){
        if(amount <= this.balance && this.walletStatus == ACTIVE){
            this.balance -= amount;
            return `Transaction Succed: your new balance is ${this.balance}`;
        }else if (amount > this.balance && this.walletStatus == ACTIVE){
            return `Transaction Failed: Insufficient Balance. Your Balance is: ${this.balance}`;
        }else if (this.walletStatus == CLOSED){
            return `Transaction Failed: Account Inactive`;
        }
    },

    amountDeposit(amount){
        if(this.walletStatus == ACTIVE){
            this.balance += amount;
            return `The balance updated successfully. New balance: ${this.balance}`;
        }else {
            return `Your account is inactive`;
        }
    }

};

document.getElementById("withdrawEvent").addEventListener("click", function(e){
    e.preventDefault();
    const withdrawAmount = Number(document.getElementById("input").value);
    let message =  document.getElementById("walletStatusMessage");

    message.textContent = wallet.withDraw(withdrawAmount);
    console.log(wallet.balance);
});

document.getElementById("depositEvent").addEventListener("click", function(e){
    e.preventDefault();
    const depositAmount = Number(document.getElementById("input").value);
    let message =  document.getElementById("walletStatusMessage");

    message.textContent = wallet.amountDeposit(depositAmount);
    console.log(wallet.balance);
});