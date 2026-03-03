//Call back function
function orderfood(item,available,callback){
if(available){
    console.log("item is being prepared");
    callback();
}
else{
    console.log("Sorry item is not prepared");
}
}
function delivery(){
    console.log("ready to delivery");
}

orderfood("pizza",false,delivery);

