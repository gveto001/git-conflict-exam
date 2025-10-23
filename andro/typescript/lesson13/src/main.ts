import MyGreeter, { moduleVersion } from './greeter.js';

console.log(`მოდულის ვერსია: ${moduleVersion}`);

const greeterInstance = new MyGreeter('გამარჯობა, მოდულებო');
console.log(greeterInstance.greet());
document.body.innerHTML = greeterInstance.greet();