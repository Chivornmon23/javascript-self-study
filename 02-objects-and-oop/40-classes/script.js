// Class = (ES6 feature) provides a more structured and cleaner way 
//      to work with objects compared to traditonal constructor
//      function ex. static keyword, encapsulation, inheritance

// class Product{
//     constructor(name, price){
//         this.name = name,
//         this.price = price;
//     }
//     displayProduct(){
//         console.log(`Product: ${this.name}`);
//         console.log(`Price: $${this.price}`);
//     }
//     calculateTotal(salesTax){
//         return this.price + (this.price * salesTax);
//     }
// }
// const salesTax = 0.05;
// const product1 = new Product("Shirt", 19.99);
// const product2 = new Product("Skirt", 19.99);

// product1.displayProduct();
// product2.displayProduct();

// const total = product1.calculateTotal(salesTax);
// console.log(`Total price (with tax): $${total.toFixed(2)}`);

// class Product {
//     #taxRate = 0.1; // Private field (enforced by the engine)
    
//     constructor(name, price){
//         this.name = name,
//         this.price = price;
//     }

//     totalPrice(){
//         return this.price * (1 + this.#taxRate);
//     }
// }
// const item = new Product("Keyboard", 50);
// console.log(item.totalPrice());

class Timer{
    constructor(seconds = 0){
        this.remaining = seconds
    }

    tick(){
        this.remaining = Math.max(0, this.remaining -1);
        return this.remaining;
    }

    reset(seconds = 0){
        this.remaining = Math.max(0, seconds);
        return this.remaining;
    }
}
