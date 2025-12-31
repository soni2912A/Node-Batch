// var a = 10
// var b = 20
// console.log(a+b);

const http =require('http');
const app = require("./app")  

// http.createServer((req , res)=>{
//  res.end("welcome to node js");
// }).listen(3000);
http.createServer(app).listen(3000);

