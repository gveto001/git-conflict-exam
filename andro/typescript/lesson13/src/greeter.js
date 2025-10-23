export default class Greeter {
    constructor(message) {
        this.message = message;
    }
    greet() {
        return `შეტყობინება: ${this.message}`;
    }
}
export const moduleVersion = "1.0";
