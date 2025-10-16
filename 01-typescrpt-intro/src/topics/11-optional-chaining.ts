export interface Passanger {
    name: string;
    children?: string[];
}

const passenger1: Passanger = {
    name: 'Fernando',
}

const passenger2: Passanger = {
    name: 'Melissa',
    children: ['Natalia', 'Elizabeth'],
}

const printChildren = ( passanger: Passanger ) => {
    const howManyChildren = passanger.children?.length || 0;
    
    console.log(howManyChildren);
}

printChildren(passenger1);