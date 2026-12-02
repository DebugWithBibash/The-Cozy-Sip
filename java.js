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