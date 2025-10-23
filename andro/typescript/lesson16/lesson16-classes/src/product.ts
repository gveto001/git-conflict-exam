export default class Product {
    
    constructor(
    public name: string,
    private price: number
    ) { }
    getInfo(): string {
        return `${this.name} - ${this.price} ლარი`;
    }

    setPrice(newPrice:number): void{
        if (newPrice > 0) {
            this.price = newPrice;
        }else {
            console.error("ფასი არ შეიძლება იყოს 0ზე ნაკლები ან ტოლი")
        }
    }
}