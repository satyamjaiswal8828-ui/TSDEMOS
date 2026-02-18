/*
1. class
2. Read only propertices
3. Optional Property
4. static propertics and methods

// 1. static properties/method are common/shared across all the objects
// 2. static properties/method can be accessed through class name directly
// 3. static properties/method can be modified using class
// 4. We can not use this for static properties, instead we can class name

*/

class Student
{
   readonly studentId:number;// read only property (can only be assigned once, inside constructor)
    name:string; // Regular Property
    email?:string; // optional property (can be undefined)
    static schoolName: string="GreenWood "; // static  variable shared among all instances/object
// constructor
    constructor(studentId:number,name:string,email?:string)
    {
        this.studentId=studentId;
        this.name=name;
        this.email=email; //if you dont pass email then it is undefined
    }

    // Method 
    displayInfo()
    {
        console.log("****** Printing readonly property ***********")
        console.log(`${this.studentId} and his name is ${this.name}`)
        console.log("School Name: ",Student.schoolName)
        if(this.email)
        {
            console.log("Email",this.email)
        }
        else
        {
             console.log("Email not provided")
        }
    }
    static changeSchoolname(newname:string):void{
        Student.schoolName=newname;
    }
}
let s=new Student(10,"Satyam")
s.displayInfo();

let s2= new Student(20,"Shivam","Satyam@gmail.com")
s2.displayInfo();

// try to modify the studentid 

// s.studentId=12345 // Cannot assign to 'studentId' because it is a read-only property.ts(2540)

// change the schoolname by the static method
Student.changeSchoolname("Sun rise Academy");
console.log("*********** After changing schoolName ***********")
s.displayInfo();
s2.displayInfo();