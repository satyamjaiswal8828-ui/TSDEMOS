// Callback Function: A function passed as an argument to another function
//  and executed later.


/* 

// function that takes callback function as an parameter;
function greet(name:string, smg:(message:string)=> void)
{
    console.log(name);
    smg("Hello"); // executing the callback function
}
// callback functiom
function showMessage(message:string)
{
    console.log(message);
}

// calling the function by passing the callback function
greet("Satyam",showMessage); */

function sum(a:number,b:number,callabck:(result:number)=> void)
{
    let result=a+b;
    callabck(result);
}


// call back function
function display(result:number)
{
    console.log("Output of the sum:"+result)
}
sum(10,20,display);