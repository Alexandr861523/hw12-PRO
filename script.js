let userLink = "";

const setLinkBtn = document.getElementById("setLink");
const goToLinkBtn = document.getElementById("goToLink");

setLinkBtn.addEventListener("click", () => {
    const input = prompt("Enter a URL (example: https://google.com)");

    if (input) {
        userLink = input;
        console.log("Saved link:", userLink);
    }
});

goToLinkBtn.addEventListener("click", () => {
    if (!userLink) {
        alert("Please enter a link first!");
        return;
    }

    window.open(userLink, "_blank");
});