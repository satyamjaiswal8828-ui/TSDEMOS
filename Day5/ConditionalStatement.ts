// if condition

/*
if(condition)
{
    statement execute;
}
*/

/* let age:number=20;
if(age>18)
{
    console.log("Number is greater");
} */

//  if else condition

/* if(condition)
{
    // Statement execute
}
else
{
     otherwise this.
} */

/* 
let num:number=10;
if(num%2==0)
{
    console.log(`Even number: ${num}`)
}
else
{
 console.log("Odd number")
} */



 // Nested if else
// in this scernario, if one conditon is true then other condtion not checked
/* if(condition1)
{
    // Statement execute
}
else if(condition2)
{
    // Statement execute
}
    else if(condition3)
{
    // Statement execute
}
else
{
     otherwise this.
} */


// Example 3 -> Depending on the marks , display appropiate grade

// marks >=90 print GRADE A
// marks >=75 print GRADE B
// marks >=60 print GRADE C
//  GRADE D

/* let marks:number=80;
if(marks>=90 && marks<=100)
{
    console.log(`${marks} Grade A`)
}
else if(marks>=75 && marks<90)
{
    console.log(`${marks} Grade B`)
}
else if(marks>=60 && marks<75)
{
    console.log(`${marks} Grade C`)
}
else
{
    console.log(`${marks} Grade D`)
} */


//switch case statement
/*
switch(expression)
{
case value 1: statement ;
              break;
case value 2: statement ;
              break;
case value 3: statement ;
              break;
default: statements;
}
*/

// Example 5 : Depending of the value of the day, print the corresponding day of the week.
/* let day:number=8;
switch(day)
{
    case 1: console.log("Monday");
    break;
    case 2: console.log("Tuesday");
    break;
    case 3: console.log("Wednesday");
    break;
    case 4: console.log("Thursday");
    break;
    case 5: console.log("Friday");
    break;
    case 6: console.log("Saturday");
    break;
    case 7: console.log("Sunday");
    break;
    default: console.log("Out of the week")
} */


// Example 6: the switch statement can also include an expression
/* let x:number=10, y:number=100;
switch(x-y)
{
    case 0: console.log("0")
    break;
    case 5: console.log("5")
    break;
    case 10: console.log("10")
    break;
    default:console.log("out of the range")
} */

    // Check if a character is uppercase.
/*     let ch:string="A";

    if(ch>="A" && ch<="Z")
    {
        console.log("this is uppar case")
    }

  //  Program 2: Check if a number is a multiple of 10
  let num:number=5;
  if(num%10==0)
  {
    console.log("Multiple of 10")
  } */
  // //// if..else Statement Programs

// Program 3: Check if a person is a teenager (age between 13 and 19)

/* let personAge:number=15;
if(personAge>=13 && personAge<=19)
{
    console.log('Age is 13')
}
else
{
     console.log('Age is below and above 13')
} */

// // Program 4: Compare two numbers and print the larger one;
/* let a:number=10;
let b:number=50;
if(a>b)
{
    console.log(`${a} is greater`)
}
else
{
    console.log(`${b} is greater`)
} */

// Program 5: Check if a number is positive, negative, or zero.
/* let a:number=-12;
if(a>0)
{
    console.log(`${a} is positive`)
}
else if(a<0)
    {
    console.log(`${a} is negative`)
}
else 
    {
    console.log(`${a} is 0`)
} */
// Check if a person is eligible for a senior citizen discount (age >= 60)
/* let person:number=60
if(person>=60)
{
    console.log("Eligible for discount")
}
else
{
    console.log("not Eligible")
} */

//// Nested if Statement Programs

// Program 7: Check if a number is positive and even
/* let a:number=1;
if(a>0 && a%2==0)
{
    console.log("Number is positive and even number also")
}
else{
    console.log("Number is negative")
} */

//Program 8: Check if a character is an uppercase vowel

/* let ch:string='I';
if(ch=="A" || ch =="E" || ch=="I" || ch=="O" || ch=="U")
{
    console.log("character is upparcase vowel")
}
else
{
     console.log("character is not upparcase vowel")
} */

//// Program 9: Find the largest of three numbers
/* let a:number=100, b:number=1510,c:number=150;
if(a>b && a>c)
{
    console.log(`${a} a is greater`)
}
else if(b>c)
{
     console.log(`${b} b is greater`)
}
else
{
     console.log(`${c} c is greater`)
} */

// // Program 10: Check if a number is a multiple of both 5 and 10
/* let num:number=51;
if(num%5==0 && num%10==0)
{
    console.log("number is a multiple of both 5 and 10")
}
else
{
    console.log("number is not a multiple of both 5 and 10")
}

// Program 11: Check if a character is a vowel or consonant
let ch:string="b";
if(ch=="A" ||  ch=="E" || ch=="I" ||ch=="O" || ch=="U")
{
    console.log("A is upparcase vowel")
}
else
{
    if(ch=="a" ||ch=="e" ||ch=="i" ||ch=="o" ||ch=="u" )
    {
        console.log("A is not upparcase vowel")
    }
    else
    {
        console.log("A is consonent")
    }
} */

// Program 12: Check if a number is divisible by both 2 and 3.
/* let num:number=2;
if(num%2==0)
{
    if(num%3==0)
    {
        console.log("Number is divisible by 2 and 3")
    }
    else {
        console.log(`${num} is divisible by 2 but not by 3.`);
    }
}
else 
{
    if(num%3==0)
    {
        console.log("Number is divisible by 3 and not divisible by 2")
    }
    else{
        console.log("Number is not divisible by any")
    }
}
 */


//// switch Statement Programs

// Program 13: Print the corresponding month name for a given month number.
let day:number=5;
switch(day)
{
    case 1: console.log("January")
    break;
    case 2: console.log("febuary")
    break;
    case 3: console.log("March")
    break;
    case 4: console.log("April")
    break;
    case 5: console.log("May")
    break;
    case 6: console.log("June")
    break;
    case 7: console.log("July")
    break;
    case 8: console.log("August")
    break;
    case 9: console.log("September")
    break;
    case 10: console.log("October")
    break;
    case 11: console.log("November")
    break;
    case 12: console.log("December")
    break;
    default:console.log("Invalid Month")
}

// Program 14: Perform basic arithmetic operations based on user input
let operation:string='**'
let x=5;
switch(operation){
    case '+': x+=5;
    console.log(x);
    break;
    case '-': x-=5;
    console.log(x);
    break;
    case '*': x*=5;
    console.log(x);
    break;
    case '/': x/=5;
    console.log(x);
    break;
    default:console.log("Invalid Operation")
}

// Program 15: Print the season based on the month number
let month2: number = 9;
switch (month2) {
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Spring");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Summer");
        break;
    case 9:
    case 10:
    case 11:
        console.log("Autumn");
        break;
    default:
        console.log("Invalid month");
}