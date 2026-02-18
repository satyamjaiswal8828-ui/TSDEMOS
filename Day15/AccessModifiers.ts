// Access Modifier->
// we can also add the access modifer in the method.


class Person
{
    public name:string; // public propertly : accessible everywhere
   protected age:number; // protected propertly -> accessible within the class and its subclass
   private ssn:string; //  private property-> accessible only within the class

    constructor(name:string,age:number,ssn:string)
    {
        this.name=name;
        this.age=age;
        this.ssn=ssn;
    }
    displayOnfo()
    {
        console.log("Name:",this.name);
        console.log("Age: ",this.age);
        console.log("ssn: ",this.ssn)
    }
}

class Emplpoyee extends Person{
    protected empid:number=100;
    constructor(name:string,age:number,ssn:string,empid:number)
    {
        super(name,age,ssn); 
        this.empid=empid;
    }
    showEmpDetails()
    {
        console.log("Name", this.name); // public accessible
        console.log("Age: ",this.age); // protected  accessible
       // console.log("SSN: ", this.ssn) // Property 'ssn' is private and only accessible within class 'Person'.ts(2341)
       console.log("Empid:",this.empid); // private , still we can access since it declared inside the same class 

    }
}


let newEmp=new Emplpoyee("Satyam",30,"10",101);
newEmp.displayOnfo(); 
// Name: Satyam
// Age:  20
// ssn:  10
newEmp.showEmpDetails();
// Name Satyam
// Age:  20
// Empid: 101
console.log(newEmp.name); // Satyam
//console.log(newEmp.age);// Not accessible -> Property 'age' is protected and only accessible within class 'Person' and its subclasses.ts(2445)
//console.log(newEmp.ssn);// Not accessible -> Property 'ssn' is private and only accessible within class 'Person'.ts(2341)
