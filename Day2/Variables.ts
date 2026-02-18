/* function varScope() // var is in functional Scope
{
    if(true)
    {
        var msg="Hello World";
    }
    console.log(msg);  // Hello World
}
varScope(); */

/* function blockScope()
{
    if(true)
    {
        let msg="hello World"
        const greet="Hello greet"
        console.log(msg) 
        console.log(greet)
    }
 //  console.log(msg) // cannot Access
 //   console.log(greet) // cannot Access
}
blockScope(); */

/* Decalration/ Value Assignment=>
    Var and let can be declared without intializaion
    
    // Ex: 1
    var x;
    x=10
    console.log(x) // 10


    let y;
    y="India"
    console.log(y) */ // India
     
 //  const must be initialized at the time of Declaration

  /*   const z; // triggerUncaughtException
    z="banaras" // triggerUncaughtException
    console.log(z); // triggerUncaughtException 

    const a=10
    console.log(a); // 10 */


/* Re-decalarion-> 
   var allows the redeclarion
   let and const don't allows the redeclarion */

// var city="Kanpur"
// var city="Dhowaha"
// console.log(city) // Dhowaha

/*
let Example=> 

let country= "India"
let country="INDIA"
console.log(country) // triggerUncaughtException 
*/

// Const Example => 
// const not allowed redeclarion

/* const city="Banaras"
const city="Prayagraj"
console.log(city) //triggerUncaughtException */


// Re-intiializaion ->
        // let and var are allows Re-intiializaion ->
        //const not allows Re-intiializaion 


/* let x=40
x=50
console.log(x);    //50

var city="India"
city="INDIA"
console.log(city);    // INDIA

const planet ="earth"
planet="Mars" // //triggerUncaughtException 
console.log(planet) //triggerUncaughtException */ 


// 5) Hoisting->

/* console.log(a)// undefined
var a=10;
console.log(a);// 10


//console.log(b); // Cannot access 'b' before initialization
let b=20;
console.log(b); // Cannot access 'b' before initialization

console.log(c); // Cannot access 'b' before initialization
const c=20;
console.log(c); */