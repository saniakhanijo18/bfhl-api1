exports.fibonacciSeries = n => {
  let a=0,b=1,res=[];
  for(let i=0;i<n;i++){res.push(a);[a,b]=[b,a+b];}
  return res;
};
exports.filterPrimes = arr => arr.filter(n => n>1 && [...Array(n).keys()].slice(2).every(i=>n%i));
const gcd=(a,b)=>b?gcd(b,a%b):a;
exports.calculateHCF = arr => arr.reduce(gcd);
exports.calculateLCM = arr => arr.reduce((a,b)=>a*b/gcd(a,b));