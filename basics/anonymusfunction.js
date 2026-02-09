//anonymous function  
let show1 =function(){
    console.log("Hello from anonymous function");
}
//single line anonymous function
let show2 = () => console.log("Hello from single line anonymous function");
let add=(a,b)=>a+b;
//multiple line anonymous function
let sum=(a,b=50) => {
    result=a+b;
    return result;
}
show1();
show2();
console.log(add(10,20));
console.log(sum(10,40));
console.log(sum(45));