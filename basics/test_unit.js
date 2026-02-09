// // const arr2=[10,20,30,"amit"]
// // const [a,b,c,d] = arr2
// // console.log("The y :" , a,b,c,d)
// let am= {
//     name: "amit",
//     age : 20,
//     key : " xyz"

// } 
// let duplicate = {...am,key:"value"}; // default value
// let duplicate1 = {...am,name:am.name,key:"value"}; // default value
// duplicate['add']="gzb"
// console.log(" my object: ",am)
// console.log(duplicate)
// console.log(duplicate1)
// am.name="amitt";
// let{name,age:currentage}=am;
// console.log(name)
// console.log(currentage)

// let duplicate2 = {name:am.name, key: "value" };
// console.log(duplicate2)

// function cakebake(mycallback){
//     console.log("1. cake is bake");
//     setTimeout(()=>{
//         console.log("2. cake is ready");
//         mycallback();
//     },2000);

// }
// cakebake(()=>{
//     console.log("3. eat the cake")
// })

function bakecake(){
    return new Promise((resolve,reject)=>{
        console.log("1. cake is bake");
        setTimeout(()=>{
           let flag = false; // try this by changing the value to false
           if(flag){
            resolve("2. cake is ready");
           }else{
            reject(" cake is not ready")
           }
        },2000);
    });
}
bakecake().then((message)=>{
    console.log(message);
    console.log("3. eat the cake")
}).catch((error)=>{
    console.log(error);
})  