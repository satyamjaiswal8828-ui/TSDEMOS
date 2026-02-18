// Named function-> A function that is declared with a name.
/*
syntax: 
function functionName(Parameter): returntype
{
   block of code.
}

functionName(); // calling a function/invoking the function


function display(): void{
    console.log("Welcome to Typescript")
}
display(); // calling function

// Named function with parameter and return type
function AddNumbers(a:number,b:number): number
{
    return a+b;
}
//let res:number=AddNumber(10,5);
//console.log(res);
console.log(AddNumbers(10,5));

//console.log(AddNumber(10,5,9)); // Expected 2 arguments, but got 3.

// Named function with rest parameters ---- Same type;
// Rest parameter dont restrict the number of values that you can
// pass to function.

function AddNumber(...add:number[])
{
    
    let i;
    let sum:number=0;
    for(i=0;i<add.length;i++)
    {
        sum=sum+add[i];
    }
    console.log("Sum of a number: "+sum)
}
AddNumber(10,5);
AddNumber(10,5,5);
AddNumber(10,5,15);
AddNumber(10,5,15);


// Named function with rest parameters ---- Multiple type;

function addElements(...elements:(number | string)[]): number
{
    return elements.length;
}
console.log("Total sum of elements:"+addElements("Satyam",2,4,5,"jaiswal"));
console.log("Total sum of elements:"+addElements("Satyam","jaiswal","Shivam", "jaiswal"));
console.log("Total sum of elements:"+addElements(1,2,3,4,5,6));






// Named function with optioal parameter(? this icon for optional)
// if out first parameter is optional then next parameter is also optional. 
// Otherwise it should provides the compile time error
//function displayDetails(id?:number,name?:string,mailid?:string):void{}



function displayDetails(id:number,name:string,mailid?:string):void{
    console.log("Id:"+id)
    console.log("Name::",name)
    if(mailid!==undefined)
    {
    console.log("mailid:"+mailid)
    }
}
displayDetails(10,"Satyam","satyamjaiswal@gmail.com"); 
// Output
/* Id:10
Name:: Satyam
mailid:satyamjaiswal@gmail.com */
/*
displayDetails(20,"Shivam")
// Output 
//Id:20
Name:: Shivam 






// Named function with default parameter
function calculateDiscount(price:number, rate:number=0.50):void
{
    let result=price*rate;
    console.log("Discount Number: "+result)
}
calculateDiscount(1000,0.30); // Output:  300
// if we already send the value in the function then this will be consider
// other wise default value is consider
calculateDiscount(1000); // 500
*/
