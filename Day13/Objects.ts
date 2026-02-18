

// Objects-> objects contains properties and behavior
// animal-> eat, color, height (properties)
// objects contains variables and variables
// Objects is collection of keys and value pair


// Ex: Emplpoyee(object )-> empid, empname, name , design , salary -->properties
//          bonus(), getemdetails(), setdetails();

// student (object )-> name ,grade ---> (properties)
//          getdetails(), setdetails()

// Different ways to create an object JS/TS

// 1. Using 'object' type - Directly define the value of  variable  (JS/TS)
// 2. Inline Type Object -> we also define the datatype of values (TS)
// 3. using type alias (TS)
// 4. using the classes (JS es16,/TS)


// Using 'object' type -> Directly define the values of variable 
// the Typescript 'object' type represents all values that are not in primitive type

// let emplpoyee:object={name:'satyam',age:30,salary:30000,job:'engineer'}

/*
let emplpoyee=
{
    name: "satyam",
    age: 30,
    salary: 30000,
    job: 'engineer',
    getDetails: function():string{
      //  console.log(this.name,this.age,this.salary,this.job);
      return `${this.name}`;
    }
}

console.log(typeof(emplpoyee)); // object
console.log(emplpoyee.name,emplpoyee.age,emplpoyee.salary,emplpoyee.job);// satyam 30 30000 engineer
console.log(emplpoyee.getDetails()); // satyam

// accessing object - approch 2(using bracket notation)
console.log(emplpoyee["name"],emplpoyee["age"],emplpoyee["salary"])// satyam 30 30000
console.log(emplpoyee["getDetails"]()) // satyam

// Modify the value
emplpoyee.job="Manager"
console.log("Updated Job: ",emplpoyee.job); // Updated Job:  Manager

emplpoyee["job"]="Teacher";
console.log("Updated Job:",emplpoyee["job"]); // Updated Job: Teacher 

//2. Inline Type Object-> We also define the datatype of the key(TS)

let student:{
    name:string,
    age:number,
    grade:string,
    getSummary:()=>string
}=
{
    name:"Satyam",
    age:18,
    grade:"A",
    getSummary:function()
    {
        return `${this.name} age is ${this.age} and grade is ${this.grade}`;
    }
}
console.log(student.getSummary()); // Satyam age is 18 and grade is A
console.log(student.name); //  Satyam

// Problem with Inline type object: Need to repeat structure for every object

// ================================================================================
// 3. using type alias (TS)-> Allows creating a new name for a existing type

console.log("*************** Using Type Alaias ************")
type product={
    name:string,
    age:number,
    getInfo:()=>string
}

    let book1:product={
        name:"Learn Java",
        age:18,
        getInfo:function()
        {
            return `${this.name} and age is ${this.age}`
        }
    }


    let book2:product={
        name:"Learn Python",
        age:28,
        getInfo:function()
        {
            return `${this.name} and age is ${this.age}`
        }
    }


    let book3:product={
        name:"Learn TS",
        age:38,
        getInfo:function()
        {
            return `${this.name} and age is ${this.age}`
        }
    }

console.log(book1.getInfo()); // Learn Java and age is 18
console.log(book2.getInfo()); // Learn Python and age is 28
console.log(book3.getInfo()); // Learn TS and age is 38

// Example 2-> Intersection type
console.log("**************** Intersection type **************")

type personal={
    name:string,
    age:number
}
type contact={
    email:string,
    phone:number
}
type candidate=personal & contact &
{
    getContactInfo:()=> string;
}
let UserInfo:candidate={
    name:"Satyam",
    age:18,
    email:"satyam@gmail.com",
    phone:8289823828,
    getContactInfo:function()
    {
        return `${this.name} and its age is:  ${this.age} and email : ${this.email}`
    }
}
console.log(UserInfo.getContactInfo());
console.log(UserInfo.name);


// Using the classes (JS ES16/ TS)
// In the classes when we create the key and value pair then we put the comma.
console.log("******************* Using the classes *******************")
class person
{
    ssn:string;
    firstname:string;
    lastname:string;

constructor(ssn:string,firstname:string,lastname:string)
{
    this.ssn=ssn ;
    this.firstname= firstname;
    this.lastname=lastname;
}
getFullname():string{
    return `${this.firstname} and ${this.lastname}`;
}
getDetails():string{
    return `${this.ssn} and ${this.getFullname()}`;
}
};

// Object Creation
let object1=new person("Sat12424","Satyam","Jaiswal");
console.log(object1.getFullname()); // satyam and Jaiswal
console.log(object1.getDetails()); // Sat12424 and satyam and Jaiswal

let object2=new person("1123Pri","Shivam","Jaiswal")
console.log(object2.getFullname()); // Shivam and Jaiswal
console.log(object2.getDetails()); // 1123Pri and Shivam and Jaiswal


*/