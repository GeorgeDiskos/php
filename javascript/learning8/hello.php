<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel = "stylesheet" href = "style.css">
    <title>hello</title>
    
</head>

<body>
    <h2>filters basic</h2>
    <button id = "filterButton">filter</button>
    <p id = "screen1"></p>

    <h2>object filters</h2>
    <button id = "filterButtonObjects">object filters</button>
    <p id = "screen2"></p>

    <h2>filter vs for loop</h2>
    <button id = "filtervsfor">object vs for</button>
    <p id = "screen3"></p>

    <h2>live search with filters</h2>
    <input type="text" placeholder = "search here" id = "inpute">
    <ul id = "prodlist">
        
    </ul>


    <h2>jquery</h2>
    <p id = "text">Text</p>
    <button id = jquery>change text</button>

    <h2>val</h2>
    <input type="text" id = "input">
    <button id = "insert">insert value</button>
    <button id = "clean">clean</button>
    <p id = "screen4"></p>

    <h2>css</h2>
    <div class="flex">
        <p id = "paragraph" class = "box">change css</p>
    </div>
    <button id = "change">change the css</button>

    <h2>hide / show / toggle</h2>
    <div class="flex">
        <p id = "paragraph2" class = "box">change css</p>
    </div>
    <button id = "hide">hide</button>
    <button id = "show">show</button>
    <button id = "toggle">toggle</button>

    <form action="postform.php" method = "post">

        <label for="name">name</label>
        <input type="text" id = "name" name = "name">
        <label for="email">email</label>
        <input type="" id = "email" name = "email">
        <input type="submit" name = "submit" id = "send">
        <p id = "error" class = "errormessage"></p>
    </form>

</body>
    <script src = "https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="script.js"></script>
    
</html>