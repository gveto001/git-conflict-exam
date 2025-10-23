// Employee.ts - მშობელი კლასი
export default class Employee {
    constructor(
        public name: string,
        protected salary: number // 'protected' ნიშნავს, რომ მასზე წვდომა ექნება ამ კლასს და მის შვილობილ კლასებს.
    ) {}

    // მეთოდი, რომელიც აბრუნებს ზოგად ინფორმაციას
    getDetails(): string {
        return `სახელი: ${this.name}, ხელფასი: ${this.salary} ლარი`;
    }
}