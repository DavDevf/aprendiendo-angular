import { Product, taxtCalculator } from './06-fuctions-destructuring'

const shoppingCart: Product[] = [
    {
        description: 'nokia',
        price: 100
    },
    {
        description: 'iPad',
        price: 150
    }
];

const tax = 0.15;

const [total, totalTax] = taxtCalculator({
    productos: shoppingCart,
    tax
})

console.log('Total', totalTax);
console.log('Tax', total);