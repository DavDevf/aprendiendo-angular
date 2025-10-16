 function whatsType<T>( argument: T):T {
    return argument;
 }

 let amIString = whatsType<string>('Hola Mundo');
 let amINumber = whatsType<number>(100);
 let amIArray = whatsType<number[]>([1,2,3,4,5]);

 console.log(amIString.split(' '));
 console.log(amINumber.toFixed);
 console.log(amIArray.join('-'));
 
 
 