import { supabase } from "./connection.js"


// GSAP
function runAnimations() {

    gsap.from(".text-onboarding", {
        x: -60,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
    });

}
runAnimations();

// CHANGING SECTIONS ON CARD
window.swapSection = function () {

    document.querySelectorAll(".tab-content-1").forEach(x => { x.classList.toggle("hidden");        
    });
    document.querySelectorAll(".tab-content-2").forEach(x =>{ x.classList.toggle("hidden")
    });

    // CALENDAR
    document.getElementById("calendar-section").classList.toggle("hidden")
    document.getElementById("grocery-continue-section").classList.toggle("hidden")
};

const signupForm = document.querySelector("#signup-form");
const loginForm = document.querySelector("#login-form")


signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const firstName = signupForm.querySelector("#first-name").value;
    const lastName = signupForm.querySelector("#last-name").value;
    const email = signupForm.querySelector("#email").value;
    const password = signupForm.querySelector("#password").value;

    await supabase
        .from("users")
        .insert(
            {
                first_name: firstName,
                last_name: lastName,
                email: email
            });

        window.location.href = "home.html"
});

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = loginForm.querySelector("#email").value;
    const password = loginForm.querySelector("#password").value;

    await supabase
    .from("users")
    .insert(
        {
            email: email,
        });

    window.location.href = "home.html"
    
});