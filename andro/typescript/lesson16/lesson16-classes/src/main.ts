import Product from './product.ts';


const laptop = new Product("ლეპტოპი", 3500);

laptop.setPrice(3450);
console.log(laptop.getInfo());

 laptop.setPrice(-100);
console.log(laptop.getInfo());
