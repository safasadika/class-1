let year = 2032;
if(year % 4 === 0 && year % 100 !==0){
    console.log("not lipyear")
}
else if (year % 4 === 0 && year % 400 == 0){
    console.log("lipyear")
}
else{
    console.log("lipyear hoba na")
}