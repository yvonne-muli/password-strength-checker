class passwordChecker {
    constructor() {
       
        this.passwordInput = document.getElementById("passwordInput"); 
        this.checkBtn = document.getElementById("checkBtn");
        this.result = document.getElementById("result");
    }
     checkPassword() {
            const password = this.passwordInput.value;

            if (password.length < 6) {
                this.result.textContent = "weak password";
                this.result.className = "weak";
            } else {
                this.result.textContent = "password submitted!";
                this.result.className = "strong";
                this.passwordInput.value = "";
            }
            
            }
}

const checker = new passwordChecker();

checker.checkBtn.addEventListener("click",function() {
    checker.checkPassword();
})


checker.passwordInput.addEventListener("keydown",function(event) {
    if (event.key === "Enter") {
        checker.checkPassword();

    }
});





