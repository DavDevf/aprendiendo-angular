function addNumbers(a: number,b:number): number {
     return a + b;
}

const addNumbersArrow = (a:number, b:number):string =>{
    return `${a + b}`;
}


function multuply(firstNumber: number, secondNumber?: number, base: number = 2){
    return firstNumber * base;
}
// const result = addNumbers(1,2);
// const result2: string = addNumbersArrow(1,2);
// const multuplyresult: number = multuply(5);

// console.log({result, result2, multuplyresult});

interface Character {
    name: string;
    hp: number;
    showHp: () => void;
}

const healtCharacter = (character: Character, amount: number) => {

    character.hp += amount;
}

const strider: Character = {
    name: 'Strider',
    hp: 50,
    showHp(){
        console.log(`Los puntos de vida son ${this.hp}`);
        
    }
}

healtCharacter(strider, 10)

strider.showHp();
 

export {};
 