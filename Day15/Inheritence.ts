// Inheitence-> 
// 1. A class can reuse the properties and methods of another class.
// 2. Inheritence is a mechanism where one class (child) can inherit the properties
// and methods of another class(Parent).
// 3. Inheritence allows you to reuse the functionality of an existing class without
// rewriting it.

// A .... properties +methods(Parent class/ super class /Base class )
// B extends A---- (Properties+method) (child class/ derived class / base class)

// Method Overriding:
// 1. A subclass/child class can provide a specific implementation of a method that is 
// already defined in its superclass.
// 2. the method must have a same name, same return type and also same parameter.

// Parent Class
class Car {
    name:string;
    color: string;
    model: string;

    constructor (name:string,color:string,model:string)
   {
    this.name=name;
    this.color=color;
    this.model=model;
   }
   start()
   {
    console.log("Car Started ")
   }
   stop()
   {
    console.log("Car Stopped ")
   }

   displayInformation()
   {
    console.log(`Car name : ${this.name} and car color : ${this.color}, and model: ${this.model}`)
   }
}
// child class
class Honda extends Car
{
    year:number;
    constructor(name:string,color:string,model:string,year:number)
    {
        super(name,color,model);
        this.year=year;
    }

    // Method Overriding
    start()
   {
    console.log("Honda Car Started ")
   }
  
   yearOfManufacter()
   {
    // 
    console.log(`Car name : ${this.name} and car color : ${this.color}, and model: ${this.model},Car year: ${this.year}`);
   }
}
// child class
class Maruti extends Car
{
     year:number;
    constructor(name:string,color:string,model:string,year:number)
    {
        super(name,color,model);
        this.year=year;
    }

    // Method Overriding
    start()
   {
    console.log("Maruti Car Started ")
   }
  
   yearOfManufacter()
   {
    // 
    console.log(`Car name : ${this.name} and car color : ${this.color}, and model: ${this.model},Car year: ${this.year}`);
   }
}

// usage
// Create Honda Object
let honda=new Honda("Honda","Red","Honda city",2026);
console.log("Car Name: ",honda.name); // Car Name:  Honda
console.log("Car Color: ",honda.color); // Car Color:  Red
console.log("Car Model: ",honda.model); // Car Model:  Honda city
console.log("Car Year: ",honda.year); // Car Year:  2026
honda.start(); // Honda Car Started  // Called child class method(Overrided)
honda.yearOfManufacter();// Car name : Honda and car color : Red, and model: Honda city,Car year: 2026

honda.displayInformation()// Car name : Honda and car color : Red, and model: Honda city
honda.stop();//  Car Stopped  // calling the parent method via child class.


console.log("*********** Create Maruti Object ***************")
// // Create Maruti Object
let maruti=new Maruti("maruti","Blue","Grand Vitara",2024);
console.log("Car Name: ",maruti.name); // Car Name:  maruti
console.log("Car Color: ",maruti.color); // Car Color:  Blue
console.log("Car Model: ",maruti.model); // Car Model:  Grand Vitara
console.log("Car Year: ",maruti.year); // Car Year:  2024
maruti.start(); // Maruti Car Started  // Called child class method(Overrided)
maruti.yearOfManufacter();//Car name : maruti and car color : Blue, and model: Grand Vitara,Car year: 2024

maruti.displayInformation()// Car name : maruti and car color : Blue, and model: Grand Vitara

// parent class variable is  holding  child class object
console.log("******* parent class variable is  holding  child class object ********* ")
let car:Car=new  Honda("Honda","White","Honda Amaze",2025);
car.displayInformation(); //  Car name : Honda and car color : White, and model: Honda Amaze
car.start(); // Honda Car Started 
//car.yearOfManufacter();  // Not accessible yom() defined inside the child class but not in the parent
