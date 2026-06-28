const plusButtons = document.querySelectorAll(".plus");
const minusButtons = document.querySelectorAll(".minus");
const quantities = document.querySelectorAll(".quantity-value");

plusButtons.forEach((button,index)=>{
    button.addEventListener("click",()=>{
        quantities[index].textContent++;
    });
});

minusButtons.forEach((button,index)=>{
    button.addEventListener("click",()=>{
        if(quantities[index].textContent > 1){
            quantities[index].textContent--;
        }
    });
});

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach(button=>{
    button.addEventListener("click",()=>{
        button.parentElement.remove();
    });
});