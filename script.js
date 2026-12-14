console.log("Hello from scipt.js!");

const pageTitle = document.querySelector(".pageTitle");
const button = document.querySelector(".friendsButton");
const patButton = document.querySelector(".patButton");
const meowButton = document.querySelector(".meowButton");
console.log(button);

const countText = document.querySelector(".fCountText");
let friendCount = parseInt(countText.textContent);
let isFriend = false;
const descText = document.querySelector(".profileText");

pageTitle.addEventListener("click", function (){
    console.log("Title was clicked");
    pageTitle.textContent = "Cat Friends 🐾";
});


button.addEventListener("click", function () {
    if (isFriend) {
        // You ARE friends, and you clicked "Unfriend"
        friendCount = friendCount - 1;
        button.textContent = "🐈 Be Friends";
    } else {
        // You are NOT friends, and you clicked "Be Friends"
        friendCount = friendCount + 1;
        button.textContent = "💔 Unfriend";
    }
    isFriend = !isFriend;
    if (friendCount === 1) {
        countText.textContent = `${friendCount} Friend`;
    } else {
        countText.textContent = `${friendCount} Friends`;
    }
    console.log(`Penny now has ${friendCount} friends`)
});

let pats = 0

patButton.addEventListener("click", function () {
    console.log("You patted Penny!");
    pats += 1
    patButton.textContent = `😻 Pats: ${pats}`

});

meowButton.addEventListener("click", function () {
    descText.textContent = "MEOW!"
})

