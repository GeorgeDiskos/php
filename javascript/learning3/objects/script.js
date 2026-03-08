const thermostat = {
    currentTemp:20,
    isOn: false,

    setTemp(temp){  
        if(this.isOn == true){
            if(this.currentTemp <= temp ){
                this.currentTemp = temp
                return temp;
            
            }else if(this.currentTemp > temp){
                this.isOn = false;
                this.currentTemp = temp
                return temp;
            }
        } else if(this.isOn == false) {
            return this.currentTemp;
        }
    }  
};

const smartHome = {
    adress: "123 Street",
    owner: "Owner Name",
    device: thermostat
};

document.getElementById("adjust").addEventListener("click", function(){
    let input = Number(document.getElementById("temperatureInput").value);
    if(smartHome.device.isOn == true){
        document.getElementById("Screen").textContent = smartHome.device.setTemp(input);
    }else{
        document.getElementById("Screen").textContent = smartHome.device.currentTemp;
    }
});

document.getElementById("switch").addEventListener("click", function(){
    smartHome.device.isOn = !smartHome.device.isOn;
    let btn = document.getElementById("switch");

    if(smartHome.device.isOn == false){
        btn.style.backgroundColor = "rgb(23, 255, 23)";
        btn.textContent = "Turn On";
    }else {
        btn.style.backgroundColor = "rgb(255, 0, 0)";
        btn.textContent = "Turn Off";
    }
});


let shopingList = [];

document.getElementById("add").addEventListener("click", function(){
    const displayPlace = document.getElementById("listView");
    let input = document.getElementById("input");

    displayPlace.textContent = shopingList;

    shopingList.push(input.value);





});



