// Super()-> used to invoke immediate parent class construtor
// Super-> used to invoke immediate parent class method
// Super-> super can not used to invoke parent class properties(variables) . In jave it is possible
// for constructor super keyword used first and this is not necesaary for method.
class Parent{

    num:number=10;
    constructor()
    {
        console.log("This is a parent class constructor")
    }
    display()
    {
        console.log("This is a parent class method ()")
    }
}

class Child extends Parent{
    num:number=20; // overridden
    constructor()
    {
        super(); // this will call the parent class constructor (must call)
        console.log("This is child class constructor")
    }
    show()
    {
       //console.log(super.num)// Class field 'num' defined by the parent class is not accessible in the child class via super
        console.log(this.num);
        console.log("This is the show method for the child class")
    }
    // overrided method
    display() {
        super.display(); // this will invoke parent class method
        console.log("This is a child class method ()")
    }
}

let obj=new Child(); // This is a parent class constructor
// This is child class constructor
 
 obj.show(); //  20 This is the show method for the child class

 obj.display(); 
 // This is a parent class method
 // This is a child class method