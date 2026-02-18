// **** forEach(), map(),filter(),reduce(),some(),every()===============

// forEach() - Executes a function once for each array element
// It takes function as a parameter

//syntax: array.forEach(function(currentValue,index, array){})

// currentValue - the current element being processed in the array
// index (optional) - the index of the current element being processed in the array
// array (optional) - the array the current element belong to

console.log("Printing fruits along with index with for loop .......")
let fruits:string[]=['apple','mango','grapes','guava','pear']
for(let i in fruits)
{
    console.log(i,fruits[i]);
}

/* console.log("Printing fruits along with index with forEach() .......")

fruits.forEach(function(element,index)
{
    console.log(`${index} ${element}`)
}
)
 
// using arrow method 
console.log("Printing fruits along with index with forEach() .......")


fruits.forEach((element,index)=>
{
    console.log(`${index} ${element}`)
}
)
/// Ex 2  
console.log("Printing fruits name to upparcase  .......")

fruits.forEach((element)=>
{
    console.log(element.toUpperCase())
}
)

*/

//2. map(): creates a new array with the result of calling the function on every
// element of an array
// It takes function as a parameter
// Return the same number of elements that we have in original array

//syntax: array.map(function(currentValue,index, array){})

let numbers:number[]=[1,2,3,4,5];
let squredNumbers=numbers.map(function(element)
{
    return (element * element)
})
console.log("squared numbers:",squredNumbers); // squared numbers: [ 1, 4, 9, 16, 25 ]
console.log("Original Array:",numbers); // Original Array: [ 1, 2, 3, 4, 5 ]


// Ex 2- double each element [1,2,3,4,5]-> [2,4,6,8,10]
console.log("******** double each element ************")
let n:number[]=[1,2,3,4,5];
let doubleNumbers=n.map(function(element)
{
    return (element*2)
})
console.log("Double numbered",doubleNumbers); // Double numbered [ 2, 4, 6, 8, 10 ]
console.log("Original number",n); //  Original number [ 1, 2, 3, 4, 5 ]


// 3. filter()-> Creates a new array with all the elements that pass /satify the function
// It takes function as a parameter.
// Return either same or fewer number of elements compared to orignial array

// Syntax:  array.filter(function(currentValue,index, array){})

// Ex1: get the even array form an array
console.log("*********** Get the even numbers form an array **************")
let evenNumber=numbers.filter((num)=> num%2==0)
console.log("Even Numbers",evenNumber); // Even Numbers [ 2, 4 ]

// Ex2-> Get the only number which is greater than 3.

console.log("*********** Get the only number which is greater than 3 **************")
let greaterNumber=numbers.filter((nume)=>nume>3)
console.log("Greater than 3 number",greaterNumber);


// reduce()->Applies a function on every element of an array and returns a single value.
// Syntax:  array.reduce(function(accumaltor,currentValue,index, array){})

// accumalator-> The accumulated value from previous iteration
// currentvalue-> The current element being processed.

// Ex1-> Get the total (sum) of all the elements in an array
console.log("******* Get the total (sum) of all the elements in an array ********")
let numberss:number[]=[1,2,3,4,5];
let totalSum=numberss.reduce((total,element)=>
{
    return (total+element)
},0); // Here 0 is default value of the accumalator
console.log("Total sum of the numbers:",totalSum) //15

// some()=> checks if any elements satisfies the condition.
// Returns true if atleast one elements passes the condition , else false

// Syntax:  array.some(function(currentValue,index, array){})

// Ex1 -> Check array contains negative values
console.log("********* Check array contains negative values ********** ")
let check=numberss.some((numes)=> numes<0);
console.log("Array contails negative value:",check);

// Ex1 -> Check array contains positive  values or not
console.log("********* Check array contains positive values or not ********** ")
let checkPositive=numberss.some((numes)=> numes>0);
console.log("Array contails negative value:",checkPositive);

// every()=> checks if all elements satisfies the condition.
// Returns true if all  elements passes the condition , else false

// Syntax:  array.every(function(currentValue,index, array){})

// Ex: check the number is even or not 
console.log("Check the number is even or not")
let evenNumbers=numberss.every((numes)=> numes%2==0);
console.log("check all numbers is even or not ? :",evenNumbers);

console.log("aaSatyamjaiswal")