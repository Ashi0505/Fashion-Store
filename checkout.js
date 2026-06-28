const payButton = document.querySelector(".pay-btn");

payButton.addEventListener("click", () => {

    const inputs = document.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input => {
        if(input.value.trim() === ""){
            valid = false;
        }
    });

    if(valid){
       window.location.href = "success.html";
    }
    else{
        alert("Please fill all details.");
    }

});