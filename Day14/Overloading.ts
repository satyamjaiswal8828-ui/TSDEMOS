// Mehod overloading and constructor overloading in typescript

class Calculator
{
    // Constructor Overloading
    constructor(); // default constructor
    constructor (a:number,b:number); // parameterized constructor

    constructor(a?:number,b?:number)
    {
         if(a!== undefined && b!==undefined)
         {
            console.log("sum of a&b ",a+b);
            
         }
         else{
            console.log("Default constuctor called")
         }
    }



    // Method Overloading
    add(a:number,b:number):number;
    add(a:number,b:number,c:number):number;
    add(a:number,b:number,c?:number):number
    {
        if(c !==undefined)
        {
            return a+b+c;
        }
    return a+b;
    }

}
// construtor overloading 
console.log("Default Constructor")
let object=new Calculator(); 
console.log("Parameterized Constructor")
let object1=new Calculator(10,20);

console.log("Add two number",object.add(10,20));
console.log("Add two number form first object",object.add(10,20,30));
console.log("Add three number from second object",object1.add(10,20,30));
