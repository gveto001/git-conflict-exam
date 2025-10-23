export default class Student {

    constructor(
        public name: string,
        public LName: string,
        private year: string,
 
    ) { }
    getage(): string{
        return`${this.age} - ${this.year} წელი `
    }
    setage(birthyear)
} 