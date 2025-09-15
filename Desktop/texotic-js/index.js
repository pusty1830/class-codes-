//varriable Declaration

//const
// const pi = 3.11;

//print the ouput
// console.log(pi);
//->3.11

//var& let

// function getName() {
//   if (true) {
//     var abc = "Supriya";
//     let a = "barsha";
//     console.log(a)
//   }

//   console.log(abc);
//   console.log(a);
// }

// getName();

// var a=1;
// var a=2;

// let a=1;
// let a=2;

//string
// let str = "Supriya";
// console.log("datatypes type:", typeof str);

// let a = 18.09;
// console.log("datatypes type:", typeof a);

// let notdedine;
// console.log("datatypes type:", typeof notdedine);

// let val=null;
// console.log("datatypes type:", typeof val);

//conditional statement

// let age = 16;

// if (age >= 18) {
//   console.log("You can vote");
// } else {
//   console.log("You can not vote");
// }

// let amitavmark=78;
// if(amitavmark>=90){
//     console.log("O")
// }else if(amitavmark>=80){
//     console.log("E")
// }else if(amitavmark>=70){
//     console.log("A")
// }else{
//     console.log("F")
// }

// let day=4;

// switch(day){
//   case 1: console.log("Monday"); break;
//   case 2:console.log("Tue"); break;
//   case 3:console.log("Wed"); break;
//   case 4:console.log("Thu"); break;
//   default:console.log("not a day");
// }

//looping
// console.log(1);
// console.log(2);
// console.log(3);
// for
//for(intialization;condition ;increment/dcrement){}

// let i=1;
// console.log(i++)  //1
// console.log(i++) //2

// console.log(++i)  //4

// for(let i=1;i<=1000;i++){
//     console.log(i)
// }

// let i=1;
// while(i<=1000){
//    console.log(i)
//    i++;
// }

//do while loop
// let i=1
// do{
//   console.log(i)
//   i++;
// }while(i<=10);

// find the number is plaindrome or not

// 121->121

//check the number is factorial

//5!=5*4*3*2*1

let n = 10;

// for (let i = 2; i <= n; i++)
// {
//   let isPrime = true;
//   for (let j = 2; j < i; j++)
//   {
//     if (i % j === 0) {
//       isPrime = false;
//       break;
//     }
//   }
//   if (isPrime) {
//     console.log(i);
//   }
// }

let val = "Hello world from js";
// console.log(val);
let arr = val.split(" ");
console.log(arr);

let output = "";

for (let i = 0; i < arr.length; i++) {//i=0
  console.log(arr[i]);  //Hello
  let rev = "";
  for (let j = arr[i].length - 1; j >= 0; j--) {
    rev = rev + arr[i].charAt(j);// Hello->(4)
    //j--  olleh 

  }

  output=output+rev;

  //output+=olleH 
  //outpu+=" "
  //o
  //i++
}
console.log(output)

// let rev="";
// for(let i=val.length-1;i>=0;i--){
// rev=rev+val.charAt(i);
// }

// console.log(rev)
//barsh output= sj morf dlroW olleH;
// op=olleHdlroWmorfsj
