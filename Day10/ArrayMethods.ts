/*

let numbers:number[]=[1,2,3,4,5];
let fruits:Array<string>=["Apple","Orange","Mango","banana"];
console.log("Number of the array : ",numbers) // Number of the array :  [ 1, 2, 3, 4, 5 ]
console.log("Name of the fruits: ",fruits); // Name of the fruits:  [ 'Apple', 'Orange', 'Mango', 'banana' ]

// length - attribute(not a method)
console.log("Total size of the numbers: ",numbers.length); // Total size of the numbers:  5
console.log("Total size of the fruits: ",fruits.length) // Total size of the fruits 4

//1. push()----- Add sigle/multiple elements to the end of an array
// syntax: array.push(element1,element2,.......element n);
numbers.push(6,7,8,9);
console.log("After push Element in the array:",numbers); //[1,2,3,4,5,6,7,8,9]

fruits.push("grapes","guava")
console.log("After push Element in the array:",fruits); // After push Element in the array: [ 'Apple', 'Orange', 'Mango', 'banana', 'grapes', 'guava' ]

//2. pop() ---> remove the last element from the array
//syntax: array.pop();
numbers.pop();
console.log("After removing last element:",numbers); // //[1,2,3,4,5,6,7,8]


fruits.pop();
console.log("After removing last element:",fruits); // After removing last element: [ 'Apple', 'Orange', 'Mango', 'banana', 'grapes' ]


//3.  shift()--> removed the first element of the array
//syntax: array.shift();
let removedElement=numbers.shift()
console.log("Removed Element:",removedElement);// 1
console.log("After removing first element:",numbers) // [2,3,4,5,6,7,8]


fruits.shift();
console.log("After removing the first fruit:",fruits);// [ 'Orange', 'Mango', 'banana', 'grapes' ]


//4. unshift()-> Add single/multiple element in the beginning of the array
// array.unshift(element1,element2,......elementn);

numbers.unshift(1,11,21);
console.log("numbers adding in the beginning",numbers)// [1,11,21,2,3,4,5,6,7,8]


// 5. concat()--> combines two or more arrays with same type
// syntax: array.concat(array1,array2,.......arrayn)

let combinedArray= numbers.concat([9,10],[11]);
console.log("Combined Array ",combinedArray) // [1,11,21,2,3,4,5,6,7,8,9,10,11]

// 6. slice()--> Extracts a section of an array;
// Starting index starts from zero.
// Ending index will be exculussive, ex: if 3 is ending index then it will consider 2(3-1)
// syntax: array.slice(start,end)

let extactedArray= fruits.slice(1,3);
console.log("After slice():",extactedArray); //  After slice(): [ 'Mango', 'banana' ]


// 7 . splice()-> Adds/ remove elements from an array (from everywhere)
// array.splice(start,deletecount ,item1,item2,.....itemN)
console.log("Total Fruits: ",fruits); //  [ 'Orange', 'Mango', 'banana', 'grapes' ]
let removedElements=fruits.splice(1,2); 
//  here 1 is a starting index, 2 is represent how
// many elements to be removed.
console.log("After Slice(1,2)",fruits);  // [ 'Orange', 'grapes' ]
console.log("removed Elements",removedElement); //1

console.log("************ Total fruits *************",fruits) //
let rem=fruits.splice(1,3);
console.log(rem);

console.log("************ Total number *************",numbers) //
let r=numbers.splice(1,4);
console.log(r);

// Ex2 
fruits.splice(1,0,'pineapple','stawbeery')
console.log("After slice (1,0,'pineapple','stawbeery'",fruits);

//8. indexOf() ->? finds the index of the element, if element not found then return -1;

// syntax: array.indexOf(searchElement). or array.indexOf(search Elements,Starting index)
// Ex1;
console.log(fruits.indexOf('pineapple')); //1
console.log(fruits.indexOf('apple')); //-1
console.log(fruits.indexOf('pineapple',2))// -1
console.log(fruits.indexOf('pineapple',1))

// 9. includes()- checks if an elements exits
// true or false
// Syntax: arrays.includes(searchElement, fromIndex)

let isappleExist=fruits.includes('apple');
console.log("Does fruit apple includes ?",isappleExist)// false

let isOrangeExist=fruits.includes('Orange');
console.log("Does fruit orange includes ?",isOrangeExist) // true


// toString() --> converts arrays to string
//syntax: arrays.toString();

console.log(numbers); //  [ 1, 4, 5, 6, 7, 8 ]
console.log("Converted arrays to string ",numbers.toString())// Converted arrays to string  1,4,5,6,7,8


let myarray:Array<string>=['w','e','l','c','o','m','e']
console.log("Original Array",myarray); //  Original Array ['w', 'e', 'l', 'c', 'o', 'm','e']

let str:string=myarray.toString();
console.log(str) // w,e,l,c,o,m,e



*/