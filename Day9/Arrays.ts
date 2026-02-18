/*
Arrray-> An array is a special type of variable that stores multiple values.
-- the value can be same type or different type.
-- Arrays are declared using '[]' or the generic 'Array<T> ' type.
-- Indexing start from 0.
-- Arrays are an ordered collection of elements.
*/

// Approch 1 : using leteral

/*
let names:string[]=[]; // Declartion;
// intilization/ assigning values
names[0]="Satyam";
names[1]="Shivam";
names[2]="Sundram";
names[4]="Aachal";
names[4]="Nehu";
*/

let names:string[]=['satyam','shivam','sundram','Aachal',"Nehu"]; // Declaration/Initilization
console.log(names);

// Approch 2-: Using the generic Array <T> type
/* let preeti:Array<string>=["Nehu","Aachal","PP","shiva"];
console.log(preeti);
let laado:Array<number>=[1,2,3,4,5,6,7,78,5467]
console.log(laado);
 */

// Example: Irritiating using tradtional method
let chotu:Array<any>=["Satyam",133,123.56,"Shivam",true,null];
//console.log(chotu);
//console.log(chotu[3]);
console.log("************** Using Traditional Method *****************")
for(let i=0;i<chotu.length;i++)
{
    console.log(chotu[i]);
}

// Example 2: Ititarting using for..in loop(Indexes)
console.log("************** Using for in loop *****************")
let don: Array<number | string> =["Jaanu", 4,"love",3];
for (let i in don)
{
    console.log(don[i]);
}
;
// Example 3 : I Ititarting using for..of loop(values)
console.log("************* Using for ... of loop *************** ")

let vari:Array<string>=["Nehu","Aachal","PP","shiva"];
for (let store of vari)
{
    console.log(store);
}

// Example 4: Passing an array to the function
console.log("************ Passing an array to the function *****************")
// Seach an element in an array using function

function search(target:number, arr:number[]): boolean
{
    for (let i=0;i<arr.length;i++)
    {
        if(arr[i]===target)
        {
            return true;
        }
    }
    return false;
}
let arr:number[]=[10,20,30,40,50];
console.log(search(30,arr)); // true
console.log(search(300,arr)); // false

// Example 5: An function takes an array amd return an array
console.log("************* An function takes an array amd return an array **************")
function capitalwords(arr:string[]): string[]
{
    let result:string[]=[];
    for (let store of arr)
    {
        result.push(store.toUpperCase());
    }
    return result;
}
let word:string[]=["hello","WORLD","Shiva","Satyam"];
console.log(capitalwords(word));


let namess:Array<string>=[];