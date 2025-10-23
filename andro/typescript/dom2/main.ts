type Product = {
    name: string;
    price: number;
};

const products: Product[] = [
    {name: "ლეპტოპი", price: 3200},
    {name: "მობილური", price: 2100},
    {name: "ყურსასმენი", price: 150},
];

const productListElement = document.querySelector('#product-list') as HTMLDListElement;

for (const product of products) {
    const listItem = document.createElement("li");

    listItem.innerText = `${product.name} - ფასი: ${product.price} ლარი`;

    productListElement.append(listItem);
}