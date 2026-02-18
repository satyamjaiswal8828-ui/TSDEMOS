/*
let data:number=10;
console.log("Data:",data); // Data: 10
let count:number=252342342353;
console.log(typeof(count),"Count: ",count) // number Count:  252342342353

// String 
let firstname:string="Satyam"
let lastname:string='Jaiswal'
let greeting:string=`Hello ${firstname} ${lastname}`
console.log(greeting); // Hello Satyam Jaiswal

//boolean use:

let isstudent:boolean=true;
let hasjob:boolean=false
console.log("IsStudent is present ",isstudent,"has job ?",hasjob) // IsStudent is present  true has job ? false

//null and undefines:
let emptyvalue:null=10;
let new1:null=null;
let isk:undefined=undefined;
console.log(typeof emptyvalue,emptyvalue); // number 10
console.log(typeof new1,new1) // object null
console.log(typeof isk,undefined) // undefined undefined



// Any => loses typescript benefits
let value:any='welcome'
console.log(typeof value); // string
value=100;
console.log(typeof value); // number
value=true;
console.log(typeof value); // boolean

//Union > you can store multiple type of data in one 
let id:number | string | boolean
id="ABC223"
console.log(id); // ABC223
id=12344
console.log(id); // 12344
id =null // Type 'null' is not assignable to type 
console.log(id); //null


// void type: used for functions that dont return anything
function show(): void{
    console.log("WElCOME")
}
show()


function sum(a:number, b:number): number
{
    return (a+b)
}
let store=sum(10,20)
console.log(store);

*/