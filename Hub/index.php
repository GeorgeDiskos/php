<?php
    session_start();
    require_once 'db/config.php';
    $title = 'Log In';
    include_once 'includes/header-login.php';
    
    
?>
<main>
    <div class="center">
        <div class="bigflex">
            <div class="lefttext">
                <p>hello</p>
            </div>
            
            <form action="login.php" method = "POST" class="login">
                <div class="loginflex">
                    <input type="text" name="username" placeholder = "Username" required>
                    <input type="password" name="password" placeholder="Password" required>
                    <button class = "createaccountbtn" type="submit">Log In</button>
                </div>
            </form>
        </div>
    </div>
</main>

<?php include_once 'includes/footer-login.php'; ?>

