// let a=65;
// let b=678;
// let c=98;
// let add=(a,b)=>(
//     p=a+b
// )
// let sub=(a,b)=>(
//     p=a-b
// )
// let mul=(a,b)=>(
//     p=a*b
// )
// let div=(a,b)=>(
//     p=a/b
// )
// console.log(add(a,b));
// console.log(sub(a,b));
// console.log(mul(a,b));
// console.log(div(a,b));
// wap to create a simple calculator using switch case
    let calculator = (a, b , operator) =>{
        switch(operator){
            case '+':
                console.log("Addition is " + (a+b));
                break;
            case '-':
                console.log(":subraction is " +(a-b));
                break;
            case '*':
                console.log("Multiplication is " + (a*b));
                break;
            case '/':
                console.log("Division is " + (a/b));
                break;
        }
    }
    calculator(10 , 5 , '+');
    calculator(10 , 5 , '-');
    calculator(10 , 5 , '*');
    calculator(10 , 5 , '/');