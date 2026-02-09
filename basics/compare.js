let a=65;
let b=678;
let c=98;
let greater=(a,b)=>(
    p=(a-b)>0?(a-c)>0?"a is greater":"c is greater":(c-b)>0?"c is greater":"b is greater"
)
console.log(greater(a,b,c));