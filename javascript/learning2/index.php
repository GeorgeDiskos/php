<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel = "stylesheet" href = "style.css">
    <title>Document</title>
    
</head>
<body>
    <input type="number" placeholder = "age" id= "input">
    <input type="submit" id = "check" value = "check age">
    <p id = "result"></p>

    <input type="number" placeholder = "grade" id= "input grade">
    <input type="submit" id = "check grade" value = "check grade" >
    <p id = "grade result"></p>

    <input type="text" placeholder = "Username" id= "username">
    <input type="password" placeholder = "Password" id= "password">
    <input type="submit" id = "check log in" value = "Log in" >
    <p id = "result log in"></p>

    <input type="number" placeholder = "first number" id = "num 1">
    <input type="number" placeholder = "second number" id = "num 2">
    <input type="submit" value = "+" id = "+">
    <input type="submit" value = "-" id = "-">
    <input type="submit" value = "*" id = "*">
    <input type="submit" value = "/" id = "/">
    <p id = "screen1"></p>

    <p id = "question">give the answer down below : 1+1</p>
    <input type="number" placeholder = "Give the answer" id = "answer">
    <input type="submit" value = "verify" id  = "verify">
    <p id = "screen2"></p>

    <input type="submit" id = "count" value = "count">
    <p id = "screen3"></p>

    <p>here will print an object</p>
    <input type="submit" id = "check-user" value = "print the object">
    <p id = "object-screen"></p>

    <p>The car tracker</p>
    <input type="text" id = "model" placeholder = "Model">
    <input type="text" id = "km" placeholder = "km">
    <input type="submit" value = "Submit Car" id = "submitBtn">
    <div id = "displayArea"></div>

    <input type="number" id = "inputmoney" placeholder = "Give the amount">
    <button type = "button" id = "withdrawEvent">Withdraw</button>
    <button type = "button" id = "depositEvent">Deposit</button>
    <p id = "walletStatusMessage"></p>
</body>
<script src="scriptforwallet.js"></script>
</html>