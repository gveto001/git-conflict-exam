const greetingText = document.querySelector("#greeting-text") as HTMLParagraphElement;
const nameInput = document.querySelector("#name-input") as HTMLInputElement;
const actionButton = document.querySelector("#action-button") as HTMLButtonElement;

actionButton.addEventListener('click', () => {
    console.log("ღილაკი დაკლიკებულია");

    const userName = nameInput.value;
    nameInput.value="";

    greetingText.innerText = "მოგესალმებით," + userName + "!";
});