// AnnoymousFunction.ts
// AnnoymousFunction(Unnamed function/Nameless function)

/*
An annoymous function is a function that does not have a name
instead, it is assigned to a variable, which acts as a name.

Syntax:

let variable=function(parameter)
{
    // function body
}
    variable ; //calling the function
*/

let msg=function():string
{
    return "Hello TypeScript";
}
console.log(msg());

// Annoymous function with parameter

let msg1=function(name:string, id:number):string
{
    return name+id;
}
console.log(msg1("satyam",10));

let multiply=function(a:number,b:number):number
{
    return a*b;
}
console.log(multiply(5,6));