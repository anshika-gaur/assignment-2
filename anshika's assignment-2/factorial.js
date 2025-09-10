// Q3. Factorial of a Number
function fact(n){
if(n==0||n==1)
    return 1;
let res=1;

for(let i=0;i<=n;i++)
{
    let res=res*i;
}
return res;
}
console.log(fact(n));
