// Step1: write a signatures of the function
// Step2: Implement a function
// Step3: Calling function


// Example1: Different parameter types(Data types)
/* function getInfo(id:number): string;
function getInfo(name:string): string;
function getInfo(param:number | string): string
{
    if(typeof param === "number")
    {
        return (`UserId is ${param}`)
    }
    else
    {
        return (`User Name is ${param}`)
    }
}
console.log(getInfo(101));
console.log(getInfo("Satyam"));
 */

// Example 2-> Different number of parameter

/* function add(a:number,b:number):number;
function add(a:number,b:number,c:number):number;
function add(a:number,b:number,c?:number):number
{
    let res;
    if(c!==undefined)
    {
        res=a+b+c;
    }
    else
    {
        res=a+b;
    }
    return res;
}
console.log(add(10,20,30));
console.log(add(10,20));
 */



// Example 2-> Different number of parameter and different number of return type

function processInput(num:number):number;
function processInput(name:string):string;

function processInput(input: number | string): number | string
{
    if(typeof input==="string")
    {
        return input.toUpperCase();
    }
    else
    {
        return input*2;
    }
}
console.log(processInput("satyam"));
console.log(processInput(5));