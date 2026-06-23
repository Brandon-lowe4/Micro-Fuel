import { supabase } from "./connection.js"

const heartButtons = document.querySelectorAll(".heart");

async function addFavourite(mealCard) {
    const title = mealCard.querySelector("h6").textContent;
    const description = mealCard.querySelector(".meal-split-card-text .p3").textContent;
    const price = mealCard.querySelector(".price h6").textContent;

    const favourite = {
        title: title,
        description: description,
        price: price,
        image_url: "",
        page_url: ""
    };

    const { error } = await supabase
        .from("favourites")
        .insert(favourite);

    if (error) {
        console.error("Could not add favourite:", error);
        return;
    }
}

function setupHeartButtons() {
    heartButtons.forEach((heart) => {
        heart.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            const mealCard = heart.closest(".meal-card");
            addFavourite(mealCard);
        });
    });
}

setupHeartButtons();
