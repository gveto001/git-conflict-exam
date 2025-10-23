export default class Greeter{
    constructor(public message: string){}

    greet(){
        return `შეტყობინება: ${this.message}`;
    }
}

export const moduleVersion = "1.0";