
export interface Product {
    description: string;
    price: number;

}

export interface TaxtCalculatorOptions {
    tax: number,
    productos: Product[];
}

const phone: Product = {
    description: 'Nokia A1',
    price: 150.0
}

const tablet: Product = {
    description: 'iPad Air',
    price: 250.0
}

// const taxtCalculator = ({tax, productos}: TaxtCalculatorOptions): [number,number] => {
// const taxtCalculator = ({tax, productos}: TaxtCalculatorOptions): number[] => {
export const taxtCalculator = (options: TaxtCalculatorOptions): number[] => {

    const {tax, productos} = options
    
    let total = 0;

    productos.forEach( ({price})=> {
        total += price;
    });

    return [total, total*tax];
}


const shopingCart = [phone, tablet];
const tax = 0.15;

const [total, taxTotal] = taxtCalculator ({
    productos: shopingCart,
    tax
})

// console.log('Total:', total);
// console.log('tax:', taxTotal);


// export {};