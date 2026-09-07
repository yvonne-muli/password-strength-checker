const passwordInput=document.getElementById("passwordInput");
const checkBtn=document.getElementById("checkBtn");
const result=document.getElementById("result");

function checkPassword() {
const password=passwordInput.value;

 if( password.length < 6) {
        result.textContent="weak password";
        result.className="weak";
    }
    else {
   result.textContent="password submitted!";
   result.className="strong";
   passwordInput.value="";
    }
}

    checkBtn.addEventListener("click", function() {
        checkPassword();
    });

    passwordInput.addEventListener("keydown", function(event) {
        if(event.key==="Enter") {
            checkPassword();
  }
  });
