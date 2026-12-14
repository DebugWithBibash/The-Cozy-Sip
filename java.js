//By Gustavo
const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".item-card");

for(let i = 0; i < buttons.length; ++i) {

    buttons[i].addEventListener("click", function() {
        console.log(buttons[i].dataset.country);

        const selectedCountry = buttons[i].dataset.country;

        for(let j = 0; j < cards.length; ++j) {
        
            if(cards[j].dataset.country === selectedCountry || selectedCountry === "all") {
                console.log(cards[j].dataset.country);
                cards[j].style.display = "";
            }
            else {
                cards[j].style.display = "none";
            }
        }
});
}

//By Bibash
//For the confirm notification after user hits submit button now
const submitBtn = document.querySelector(".submit")
const resetBtn = document.querySelector(".reset")
const orderForm = document.querySelector(".order-form")
const customer = document.querySelector("#cust-name")

orderForm.addEventListener("submit", () => {
    alert(`${customer.value}, your order has been placed and will be ready in 10 minutes. Thank you for ordering from The Cozy Sip. Have a great day.`)
}) 


//Decision to either clear the form or not
resetBtn.addEventListener("click", () => {

    const answer = confirm("Are you sure want to clear the form?");

    if (answer) {
        orderForm.reset();
        alert("Your preOrder form has been cleared. Thank you visiting The Cozy Sip.")
    }   
})