console.log("Hello from scipt.js!");

const pageTitle = document.querySelector(".pageTitle");
const button = document.querySelector(".friendsButton");
const patButton = document.querySelector(".patButton");
const meowButton = document.querySelector(".meowButton");
console.log(button);

const countText = document.querySelector(".fCountText");
const descText = document.querySelector(".profileText");

pageTitle.addEventListener("click", function (){
    console.log("Title was clicked");
    pageTitle.textContent = "Cat Friends 🐾";
});

button.addEventListener("click", function () {
    console.log("Be Friends was clicked!");
    button.textContent = "✓ Friends";
    countText.textContent = "135 Friends";
});

patButton.addEventListener("click", function () {
    console.log("You patted Penny!");
});

meowButton.addEventListener("click", function () {
    descText.textContent = "MEOW!"
})

