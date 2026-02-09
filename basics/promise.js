function tokashmir(){
    return new Promise((resolve, reject) => {
        console.log("1. going to kashmir");
        setTimeout(()=>{
            let petrol=90;
            if(petrol>=100){
                resolve("2. i can go to kashmir");

            }
            else
                reject("3.i can not got to kashmir");
        },2000)
});
}
tokashmir().then((message)=>{
    console.log(message);
    console.log("4. enjoy the trip")
}).catch((error)=>{
    console.log(error);
})