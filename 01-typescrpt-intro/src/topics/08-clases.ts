export class Person {
    // public name: string;
    // private address: string;

    constructor( 
        public firstName:string,
        public lastName: string, 
        private address:string = 'No Address'
    ){
    }

}

// export class Hero extends Person {
//     constructor(
//         public alterEgo: string,
//         public age: number,
//         public realName: string,
//     ){
//         super(realName)

//     }
// }

export class Hero{

    // public Person: Person;
    constructor(
        public alterEgo: string,
        public age: number,
        public realName: string,
        public person: Person
    ){
        // this.Person = new Person(realName);s

    }
}

const tony = new Person('Tony','Stark' , 'NY')
const iroman = new Hero('Ironman',45, 'Tony', tony);

console.log(iroman);

