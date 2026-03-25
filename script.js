const container = document.getElementById("container");

container.addEventListener("click", function (event) {

    if (event.target.tagName === "BUTTON") {
        const buttonNumber = event.target.dataset.btn;

        console.log(`You clicked button ${buttonNumber}`);
        alert(`You clicked button ${buttonNumber}`);
    }

});