let ClickValue = 1;

const LoginFunc = (event) => {
    event.preventDefault();

    const UsernameValue = document.getElementById("username").value.trim();
    const PasswordValue = document.getElementById("password").value.trim();

    if (!UsernameValue || !PasswordValue) {
        alert("Please fill in all fields ⚠️");
        return;
    }

    const storedPassword = localStorage.getItem(UsernameValue);

    if (storedPassword && storedPassword === PasswordValue) {
        window.location.href = "mainpage.html";
    } else {
        alert("Incorrect username or password ❌");
    }
};

const SignUpButton = () => {
    const formContainer = document.getElementById("form-container");
    const title = document.getElementById("title");
    const withText = document.getElementById("with-text");
    const signupBtn = document.getElementById("signup-button");
    const rightContainer = document.getElementById("right-container");

    if (ClickValue === 1) {
        formContainer.innerHTML = `
            <div class="input-group">
                <i class="fa-solid fa-user"></i>
                <input type="text" id="new-username" placeholder="Create Username" required>
            </div>
            <div class="input-group">
                <i class="fa-solid fa-key"></i>
                <input type="password" id="new-password" placeholder="Create Password" required>
            </div>
            <div class="input-group">
                <i class="fa-solid fa-lock"></i>
                <input type="password" id="confirm-password" placeholder="Confirm Password" required>
            </div>
            <button type="submit" class="login-button" onclick="SignUpFunc(event)">Sign Up</button>
        `;
        title.innerText = "Sign Up";
        withText.innerText = "Or sign up with:";
        signupBtn.innerText = "Login";
        ClickValue = 0;
        document.getElementById("AccessText").innerText = "Join Us!";
        document.getElementById("Bio").innerText = "Enter your personal details and start your journey with us";
    } else {
        formContainer.innerHTML = `
            <div class="input-group">
                <i class="fa-solid fa-user"></i>
                <label for="username" style="font-weight: bold"> Username</label><br>
                <input type="text" id="username" name="username" placeholder="Enter Username" required>
            </div>
            <div class="input-group">
                <i class="fa-solid fa-key"></i>
                <label for="password" style="font-weight: bold"> Password</label><br>
                <input type="password" id="password" name="password" placeholder="Enter Password" required>
            </div>
            <button type="submit" class="login-button" onclick="LoginFunc(event)">Login</button>
        `;
        title.innerText = "Login";
        withText.innerText = "Or login with:";
        signupBtn.innerText = "Sign Up";
        ClickValue = 1;
        document.getElementById("AccessText").innerText = "Hello, Friend!";
        document.getElementById("Bio").innerText = "Enter your personal details and start journey with us";
    }

    adjustContainerHeight();
};

const SignUpFunc = (event) => {
    event.preventDefault();

    const username = document.getElementById("new-username").value.trim();
    const password = document.getElementById("new-password").value.trim();
    const confirm = document.getElementById("confirm-password").value.trim();

    if (!username || !password || !confirm) {
        alert("Please fill all fields ⚠️");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match ❌");
        return;
    }

    if (localStorage.getItem(username)) {
        alert("This username already exists 😬");
        return;
    }

    localStorage.setItem(username, password);
    alert("Account created successfully 🎊");

    SignUpButton();
};

const loginContainer = document.getElementById("login-container");

function adjustContainerHeight() {
    const formHeight = document.getElementById("form-container").offsetHeight;
    const rightHeight = document.getElementById("right-container").offsetHeight;
    loginContainer.style.height = Math.max(formHeight, rightHeight) + 60 + "px";
}

window.addEventListener("resize", adjustContainerHeight);
document.getElementById("signup-button").addEventListener("click", adjustContainerHeight);
document.getElementById("form-container").addEventListener("input", adjustContainerHeight);

adjustContainerHeight();
