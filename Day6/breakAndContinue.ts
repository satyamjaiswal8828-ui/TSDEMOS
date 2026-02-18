// break -> is used to exit form the current loop
/* for(let i=1;i<=10;i++)
{
    if(i==5)
    {
        break;
    }
    console.log(i) //1,2,3,4
}
 */
// continue: skip the current iteration


for(let i=1;i<=10;i++)
{
    if(i==5)
    {
        continue;
    }
    console.log(i) //1,2,3,4,6,7,8,9, 10
}