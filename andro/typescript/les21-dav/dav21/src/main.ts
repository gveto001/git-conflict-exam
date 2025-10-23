const item1Price = 15;
const item2Price = 20; 

let item1Quantity = 3;
let item2Quantity = 2;

let all = 15 * 3 + 20 * 2;
console.log(`შუალედური ჯამი ${all}`);

const vatRate  = 0.18;

let dgg = all * vatRate;
console.log(`დღგ: ${dgg.toFixed(1)}`);

let last = all - dgg;
console.log(`საბოლოო ფასი: ${last.toFixed(1)}`);