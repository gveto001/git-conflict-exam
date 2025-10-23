var greetingText = document.querySelector("#greeting-text");
var nameInput = document.querySelector("#name-input");
var actionButton = document.querySelector("#action-button");
actionButton.addEventListener('click', function () {
    console.log("ღილაკი დაკლიკებულია");
    var userName = nameInput.value;
    nameInput.value = "";
    greetingText.innerText = "მოგესალმებით," + userName + "!";
});
