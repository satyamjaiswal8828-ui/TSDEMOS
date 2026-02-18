/*
// Tuples in Typescript:
// A tuple is fixed length array where each element has a specific type.
// It Helps in storing multiple fields of different datatype together.

// Ex-1> tuple with 2 values of string ,number

let person:[string,number]=["Satyam",786];
console.log(person[0]);
console.log(person[1]);
console.log(person);

// Ex -2 -> Tuple with multiple values
let user :[number,boolean,string,number]=[10,true,"shivam",10];
console.log(user);

// Ex -3 -> Iterating over a tuple using a traditional for loop
console.log("************ Using traditional for loop ***************")
for(let i=0;i<user.length;i++)
{
    console.log(user[i]); //  10, true, shivam,101
}
// Ex-4  Using for...in loop
console.log("************ Using for...in loop **************")
for ( let store in user)
{
    console.log(user[store]); //  10, true, shivam,101
}
// Ex -5  Using for...of loop
console.log("************ Using for...of loop ****************")
for ( let save of user)
{
    console.log(save); // 10, true, shivam,101
}

// Tuple Array (Array of tuples)
console.log("******************** Tuple Array *******************")
let student:[number,string][]=[[101,"satyam"],[102,"Shivam"],[103,"Sundram"]];
console.log(student); // [ [ 101, 'satyam' ], [ 102, 'Shivam' ], [ 103, 'Sundram' ] ]
console.log(student[0]); // [ 101, 'satyam' ]
//console.log(student[0][0]);  // 101
// console.log(student[0][1]); // satyam

let tp=student[0];
console.log(tp[0]); // 101
console.log(tp[1]); // satyam

*/