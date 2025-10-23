var products = [
    { name: "ლეპტოპი", price: 3200 },
    { name: "მობილური", price: 2100 },
    { name: "ყურსასმენი", price: 150 },
];
var productListElement = document.querySelector('#product-list');
for (var _i = 0, products_1 = products; _i < products_1.length; _i++) {
    var product = products_1[_i];
    var listItem = document.createElement("li");
    listItem.innerText = "".concat(product.name, " - \u10E4\u10D0\u10E1\u10D8: ").concat(product.price, " \u10DA\u10D0\u10E0\u10D8");
    productListElement.append(listItem);
}
