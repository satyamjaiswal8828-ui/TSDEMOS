1. //Write a program to calculate the sum of the first 10 natural numbers using a while loop.
/* let i:number=1;
let sum=0;
while(i<=10)
    {
        sum=sum+i;
        i++;
    } 
    console.log("Sum of the number:",sum); */

// 2. Write a program to calculate the factorial of a given number using a while loop. 
/* let i:number=5;
let fact =1;
while(i>0)
{
    fact=fact*i;
    i--;
}
console.log("Factorial of a number:"+fact)
 */

// 3. Write a program to reverse a given number using a while loop. 
/* let n:number=54321; let new1:number;
let res=0;
while(n!=0)
{
    new1=n%10;
    res=(res*10)+new1;
    n=Math.floor(n/10);
}
console.log("Reverse Number:"+res); */

// // 4. Check if a number is prime
/* let no:number=1;
let isflag:boolean=true;
if(no<=1)
{
    console.log("Not prime number")
}
for(let i=2;i<no;i++)
{
    if(no%i==0)
    {
        isflag=false;
    }
}
    if(isflag)
    {
        console.log("Prime number")
    }
    else
         console.log("not Prime number") */
// // 5.5. Write a program to find the largest digit in a given number using a while loop. 
/* let no:number=4532681;
let max:number=0;
while(no!=0)
{
    let res=no%10;
    if(res>max)
    {
        max=res;
    }
    no=Math.floor(no/10);
}
console.log("Max digit is:"+max) */

// 6. Write a program to check if a given number is a palindrome using a while loop.
/* let palindrome:number=1221;
let store:number=palindrome;
let reverse:number=0;
while(palindrome!=0)
{
    let digit=palindrome%10;
    reverse=(reverse*10)+digit;
    palindrome=Math.floor(palindrome/10);
}
if(reverse==store)
{
    console.log("Palindrome")
}
else
{
    console.log("Not palindrone")
} */


 /*    // Print 1 to 10 using do while loop
    let i:number=1;
    do{
        console.log(i);
        i++;

    }while(i<=10) */

   // 8. Write a Java program that performs basic arithmetic operations (addition, subtraction,
//multiplication, and division) using a do-while loop until the user chooses to exit. 

/* let op:string="y";
do
{
    let num1=10;
    let num2=10;
    let res:number;
    let oop:string='+'
    console.log("Executing statement")
    switch(oop)
    {
        case '+':   res=num1+num2;
        console.log("Addition :"+res);
        break;
          case '-':   res=num1-num2;
        console.log("Substraction :"+res);
        break;
        case '*':   res=num1*num2;
        console.log("Multiplication :"+res);
        break;
          case '/':   res=num1/num2;
        console.log("Division :"+res);
        break;
        default:console.log("Invalid Operation")
    }
   op = "n";
}while(op=='y'); */

// Print Multiples of 5 from 5 to 50 
/* for(let i=5;i<=50;i+=5)
{
    console.log(i);
}
 */
//  Print Prime Numbers between 1 and 50 
let isflag:boolean=true;
for(let i=2;i<50;i++)
{
    if(i%2==0)
    {
        isflag=false;
    }
    if(isflag)
    {
    console.log("PrimeNumber"+i);
    }
    else
    {
        console.log("Not prime number"+i)
    }
}
