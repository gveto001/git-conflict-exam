// QuoteApp.ts

export default class QuoteApp {
    // private თვისებები, რომლებიც მხოლოდ ამ კლასის შიგნით იქნება ხელმისაწვდომი
    private quotes: string[] = [
        "იყავი ცვლილება, რომლის ნახვაც გსურს სამყაროში.",
        "ერთადერთი გზა, აკეთო დიდი საქმე, არის გიყვარდეს ის, რასაც აკეთებ.",
        "ცხოვრება არის ის, რაც ხდება, სანამ შენ სხვა გეგმებს აწყობ.",
        "წარმატება საბოლოო არ არის, მარცხი ფატალური არ არის: მთავარია გაგრძელების გამბედაობა."
    ];
    private quoteDisplayElement: HTMLParagraphElement;
    private newQuoteButtonElement: HTMLButtonElement;

    // კონსტრუქტორი, რომელიც ამუშავებს აპლიკაციის საწყის ლოგიკას
    constructor(appElement: HTMLDivElement) {
        // ვპოულობთ საჭირო HTML ელემენტებს
        this.quoteDisplayElement = appElement.querySelector('#quote-display')!;
        this.newQuoteButtonElement = appElement.querySelector('#new-quote-button')!;

        // ვამაგრებთ ივენთს ღილაკზე
        this.attachEvents();
        // ვაჩვენებთ პირველ, საწყის ციტატას
        this.showNewQuote();
    }

    // პირადი მეთოდი, რომელიც ამაგრებს ღილაკზე კლიკის ივენთს
    private attachEvents(): void {
        // this.showNewQuote.bind(this) უზრუნველყოფს, რომ showNewQuote მეთოდის შიგნით
        // "this" ისევ ამ კლასის ობიექტს აღნიშნავდეს
        this.newQuoteButtonElement.addEventListener('click', this.showNewQuote.bind(this));
    }

    // პირადი მეთოდი, რომელიც აჩვენებს ახალ ციტატას
    private showNewQuote(): void {
        const randomIndex = Math.floor(Math.random() * this.quotes.length);
        const randomQuote = this.quotes[randomIndex];
        this.quoteDisplayElement.innerText = randomQuote;
    }
}