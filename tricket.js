let tricketprice = 500;
let age = 30;
let finalprice;
if (age < 10){
    finalprice = 0;

}
else if (age >= 10 && age <= 17){
    finalprice = tricketprice * 0.5
}
else if (age >= 18 && age <= 59){
    finalprice = tricketprice 
}
else if(age >= 60){
    finalprice = tricketprice * 0.6
}
else{
    console.log("invalid age!")
}
    
