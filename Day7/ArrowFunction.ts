// Arrow Function/ Lamda Function
/*
lamda function refers to the programming.
lamda functions are a concise mechnasism to represent annoymous function
these functions are also called a arrow function.

these are 3 parts to lamda functions.
1. Parameter -> A function may have optionally have parameters.
2. The fat Arrow notation/lamda notation (= >) -> It is also called go to operator
3. Statements - represents the functions instruction set

// syntax:
    let variable= (parameter) = >
    {
       // block of code
    }
    variable();
*/

// Example 1: Arrow function with no parameter and no returntype
/* let greet=(): void =>
{
    console.log("Hello Programming");
}
greet(); */

// Ex 2-> Arrow function with parameter and return type

/* let addNumber=(a:number,b:number):number=>
{
    return a+b;
}
console.log(addNumber(5,6));
 */
// Ex 3-> Arrow function with implicit return
// this should work when you have single statement to return.

let addNumber=(a:number,b:number):number=> a+b;
let mul=(c:number,d:number):number=> c*d;
console.log("Addition of a number: "+addNumber(10,20));
console.log("Multiplication of a number: "+mul(20,30));

// Arrow function with optional parameter
let displayDetails=(id:number,name:string,mailid?:string)=>
    {
    console.log("Id:"+id)
    console.log("Name::",name)
    if(mailid!==undefined)
    {
    console.log("mailid:"+mailid)
    }
}
displayDetails(10,"Satyam","satyamjaiswal@gmail.com"); 
displayDetails(10,"Satyam"); 


// Arrow function with default parameter
let calculateDiscount=(price:number, rate:number=0.50)=> 
{
    let result=price*rate;
    console.log("Discount Number: "+result)
}
calculateDiscount(1000,0.30); // Output:  300
// if we already send the value in the function then this will be consider
// other wise default value is consider
calculateDiscount(1000); // 500


// Arrow function with rest parameters ---- Multiple type;

let addElements=(...elements:(number | string)[]): number => 
{
    return elements.length;
}
console.log("Total sum of elements:"+addElements("Satyam",2,4,5,"jaiswal"));
console.log("Total sum of elements:"+addElements("Satyam","jaiswal","Shivam", "jaiswal"));
console.log("Total sum of elements:"+addElements(1,2,3,4,5,6));


