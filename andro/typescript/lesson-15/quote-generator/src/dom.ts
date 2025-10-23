// "ვიჭერთ" HTML ელემენტებს და ვაექსპორტებთ, რომ main.ts-მა გამოიყენოს
export const quoteDisplayElement = document.querySelector<HTMLParagraphElement>('#quote-display')!;
export const newQuoteButtonElement = document.querySelector<HTMLButtonElement>('#new-quote-button')!;

// ფუნქცია, რომელიც მიღებულ ტექსტს ასახავს p ელემენტში
export function displayQuote(quote: string): void {
    quoteDisplayElement.innerText = quote;
}