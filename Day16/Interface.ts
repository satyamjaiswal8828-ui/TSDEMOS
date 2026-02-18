// Interface-> 
/*
    1. An Interface in typescript is a way to deifne the stucture of the object
    2. It tells the compiler what properties and types an object should have.
    3. It's like a blueprint for objects.


Abstract Method: we only signature of the method (there is no implementation)

interface InterfaceName
{
properties
abstract methods
}

1. Regular properties
2. Optional properties
3. Readonly properties and function types
4. Extending interfaces
5. Class implements interface



// Example 1: Basic Interface
interface person
{
    name:string;
    age:number;

}

let student: person= {
    name:"Satyam",
    age:30
}
console.log(student.name); // Satyam
console.log(student.age); //30
console.log(student["name"]); // Satyam
console.log(student); // { name: 'Satyam', age: 30 }


// Example 2: Optional Properties (?)
interface Employee
{
    id:number;
    name:string;
    department?: string;
}
let obje: Employee={
    id:20,
    name:"Shiba",
}
let obje1: Employee={
    id:30,
    name:"Dannu",
    department:"Tech"
}
console.log(obje.id,obje.name, obje.department); // 20 Shiba undefined
console.log(obje1.id,obje1.name,obje1.department); // 30 Dannu Tech


// Example 3 : Readonly Properties (readonly to prevent modification ) & function type


interface book
{
    name:string;
    readonly bookid:number;

    display():void;
}
let bookObject:book={
    name:"Geeta",
    bookid:101,
    display()
    {
        console.log("BookName:",bookObject.name,"BookObject:",bookObject.bookid);
    }
}
console.log(bookObject.name,bookObject.bookid); // Geeta 101
bookObject.display() // BookName: Geeta BookObject: 101


console.log("After changing the values")
bookObject.name="Ramayan"
//bookObject.bookid="201" // Cannot assign to 'bookid' because it is a read-only property.ts(2540)
console.log("Changes Book name:", bookObject.name); // Changes Book name: Ramayan


// Example 4:  Extending Interfaces(Inheritence is applicable)

interface animal
{
    name:string;
    id:number;

    display():void;
}
interface species extends animal {
    phone:number
    print():void;
}
let animalObject:species={
    name:"Hathi",
    id:111,
  phone:724,
   //static phone:724// 'static' modifier cannot be used in interface.

    display(){
        console.log(animalObject.name,animalObject.id,animalObject.phone)
    },

    print(){
            console.log("My animal name is:",animalObject.name);
    }
}

console.log(animalObject.name) // Hathi
animalObject.display(); // Hathi 111 724
animalObject.print(); // My animal name is: Hathi


// Example 5: 
// Class can extends another class
// interface can extends another interface

// class can extends interface 

interface animal{
    name: string;
    sound():void;
}
class dog implements animal {
    name:string;
    constructor(name:string)
    {
        this.name=name;
    }
    sound()
    {
        console.log("Barking .....")
    }
}

let pet=new dog ("Cat");
console.log("Pet Name :",pet.name); // Pet Name : Cat
pet.sound(); // Barking .....

*/

interface Greet {
 (name: string): string;
}
const sayHello: Greet = (name) => {
 return `Hello, ${name}`;
};
console.log(sayHello("Satyam"));
