console.log("Hello from scipt.js!");

const pageTitle = document.querySelector(".pageTitle");
const cards = document.querySelectorAll(".profileCard");
let friendCounter = document.querySelector(".friendTotal")
let friendTopCount = 0

pageTitle.addEventListener("click", function (){
    console.log("Title was clicked");
    pageTitle.textContent = "Cat Friends 🐾";
});

cards.forEach((card) => {
    const friendButton = card.querySelector(".friendsButton");
    const countText = card.querySelector(".fCountText");
    
    let friendCount = parseInt(countText.textContent);
    let isFriend = false;

    friendButton.addEventListener("click", function () {
    if (isFriend) {
        // You ARE friends, and you clicked "Unfriend"
        friendCount = friendCount - 1;
        friendButton.textContent = "🐈 Be Friends";
        friendTopCount -= 1
    } else {
        // You are NOT friends, and you clicked "Be Friends"
        friendCount = friendCount + 1;
        friendButton.textContent = "💔 Unfriend";
        friendTopCount += 1
    }
    isFriend = !isFriend;
    if (friendCount === 1) {
        countText.textContent = `${friendCount} Friend`;
    } else {
        countText.textContent = `${friendCount} Friends`;
    friendButton.classList.toggle("isFriend", isFriend);
    friendCounter.textContent = `You have ${friendTopCount} cat friends`
    }});
});