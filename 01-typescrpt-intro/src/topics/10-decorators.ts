 function classDecorator(
    constructor: any
 ){

    return class extends constructor {
        newProperty = 'New Property';
        hello = 'override';
    }

 }