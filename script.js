const newWindow = document.querySelector("#newWindow");
newWindow.addEventListener("click", () => {
    window.open("https://www.google.com/", "_blank", "width=800,height=400");
});