// String -> Text value or a combination of characters

/*1. Single Quote-> String literal 'Single Quote'
  2. Dounel Quote-> String literal "Doubel Quote"
  3. backtick() -> String template -> When we try to use a string variable
   inside another String value ${variable}
  4. Index is starting from 0
  // ' '   or " " or   ``(backtick)

*/

// Declaration of String ->

let str1: string='This is string with single quote'
let str2: string="This is string with double quote"
let str3: string=`This is string with backtick quote`

console.log(str1); // This is string with single quote
console.log(str2); // This is string with double quote
console.log(str3); // This is string with backtick quote

// When to use backtick operator
let num:number=10;
console.log("Numeber is ",num); // Numeber is  10
console.log(`Number is ${num}`); // Number is 10

// String method();
let str:string="Hello, Typescript!"

// lenght -> how many number of character
// find the length of the string
console.log("Length of the string",str.length); // 18

// .toUpparCase() and .toLowerCase()
console.log("***********  .toUpparCase() and .toLowerCase() ************")
console.log("Upparcase method",str.toUpperCase())
console.log("Lowercase method",str.toLowerCase());

// 3. charAt(index) and indexOf(string)
console.log("******** charAt(index) and indexOf(string) **********")
console.log("charAt of ",str.charAt(4)); //o
console.log("charAt of ",str.indexOf('Type')); // 7
console.log("charAt of ",str.indexOf('type')); // -1


//let str:string="Hello, Typescript!"
//.               0123456789

//4 . substring(starting index, ending index)
// ending index is exclussive 

console.log(str.substring(1,5)); // ello

// 5. includes() : return true or false (boolean)
// string value is case sensitive
console.log(str.includes("abc")) // false
console.log(str.includes("he")) // false
console.log(str.includes("He")) // true

// 6. startsWith() and endsWith() --> return a boolean value (true/false)
//let str:string="Hello, Typescript!"
console.log("********* startsWith() and endsWith() ************")
console.log("starts with",str.startsWith("Hello"))// true 
console.log("starts with",str.startsWith("hello"))// false
console.log("ends with", str.endsWith("!"))//  true 
console.log("ends with",str.endsWith("st")) // false

// 7. replace() 
//let str:string="Hello, Typescript!"

console.log("Replaced String",str.replace("Typescript","World")); // Replaced String Hello, World!

// 8 split()  -> break the string into multiple parts based on the delimeter, returns an array

// Ex1->
let wordd:string[]=str.split(" ");
console.log(wordd); // [ 'Hello,', 'Typescript!' ]

// Ex2 -> 
let mystring:string="abc@gmail.com,xyzabc";
let arr1=mystring.split(",")
console.log(arr1); // [ 'abc@gmail.com', 'xyzabc' ]
console.log("Email",arr1[0]); // Email abc@gmail.com
console.log("Password",arr1[1]); // Password xyzabc

// 9. trim(), trimStart(), trimEnd()
console.log("********* trim(), trimStart(), trimEnd() ************")
mystring="    welcome.  to     typescript     ";
console.log(mystring); //     welcome.  to     typescript     

console.log("Trimmed",mystring.trim()); // Trimmed welcome.  to     typescript
console.log("TrimmedStart",mystring.trimStart()); // TrimmedStart"welcome.  to     typescript    "// isne begin se space remove ho gya
console.log("TrimmedEnd",mystring.trimEnd());// TrimmedEnd"     welcome.  to     typescript" // ye end me spaces remove ho gya

// concat() 
str1="welcome"
str2=" to typescript";
str3=" and javascript"
let sttr=str1.concat(str2);
console.log("Concated String:",sttr); // Concated String: welcome to typescript
console.log(str1+str2);  // welcome to typescript // this is alternative but not recommeded
console.log("welcome".concat("to Tyepscript")); // welcometo Tyepscript

console.log(str1.concat(str2).concat(str3)); // welcome to typescript and javascript

// Concept of string immutablity-> (immutable -> cannot change original)


str1="welcome"
let modified =str1.concat("to typescript")
console.log(str1);//  welcome
console.log(modified) //  welcometo typescript


// Multiple String  -> use with `backtick`
let multiple=`welcome
                 to tuple `
                 console.log(multiple);// welcome
                 //                             to tuple 