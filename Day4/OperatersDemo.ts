/* let a:number=10,b:number=20;
//Arithmetic Operations
console.log("***********  Arithmetic Operator *********** ")
console.log(a+b) //30
console.log(b-a)//10
console.log(b*a)//200
console.log(b/a)//2
console.log(b%a)//0
console.log(b**a)//102400000(Basicaly its a power)


// Assignment Operator
a=10;
b=5;
console.log("*********** Assignment Operator *********** ")

console.log("Output: ",a=a+b); // a+=b =15
console.log("Output: ",a+=b); //20
console.log("Output: ",a-=b);//15
console.log("Output: ",a*=b);//75
console.log("Output: ",a/=b);//15
console.log("Output: ",a%=b);//0

console.log("*********** Relational Operator *************")

//Relational Operator => It always return boolean value(true/false)

// > < >= <= == != ===(Strict Equaility)
a=10;
b=20
console.log(a>b); // false
console.log(a<b); // true
console.log(a<=b); // true
console.log(a>=b) //false
console.log(a!=b) // true
console.log(a==b) // false

// Difference between ==(eqauality) or === (Strict Equaility)
console.log("************ ==(eqauality) or === (Strict Equaility)*********")
let num1:any=10; //number type
let num2:any="10" // String Type
console.log("Output of equality: ", num1==num2) // true
console.log("Output of Strict equality: ", num1===num2) //false (compare the values and datatype as well)



// logical Operators. && || !  
// it return only boolean value (true/false )
// works between boolean variables

// b1     b2         &&         ||        !b1
// true   true       true       true     false
// true   false     false      true
// false  true      false      true      true
// false  false     false      false

console.log("************* Logical Operators **************")
let b1:boolean= true;
let b2:boolean= false;
console.log("Output of && ", b1 && b2); // false
console.log("Output of || ", b1 || b2); // true
console.log("Output of ! ", !b1); // false


// combination of logical and relational operator
console.log("********* combination of logical and relational operator *********")
console.log(20>10 && 10<20) // true
console.log(10<20 || 5>10) // true */