const titleElement = document.querySelector('#main-title') as HTMLHeadElement;

// ნაბიჯი 2: დავბეჭდოთ მისი ამჟამინდელი ტექსტი.
console.log("საწყისი ტექსტი:", titleElement.innerText);

// ნაბიჯი 3: შევცვალოთ ტექსტი.
titleElement.innerText = "გამარჯობა, typeScript!";


titleElement.style.color = "blue";
titleElement.style.backgroundColor = "lightgray";
titleElement.style.padding = "10px";

const PElement = document.querySelector('#pp') as HTMLHeadElement;

console.log()
