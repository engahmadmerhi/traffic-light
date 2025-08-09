// document.write("dddd");
// console.log("dddd");
// console.error("text");
// document.write("text");
// document.write("text");
// document.wrte("text");
// document.write("text");

// document.write("<h1>hello java</h1>");
// console.log("hello");
// window.alert('java');
// confirm("ali");
// prompt(123);
// let firstName = "ali";
// let Nmae = "merhi";
// console.log(firstName+" "+Nmae);
// let lastNma = +"merhi";
// console.log(typeof tNma);
// console.log(Number.isInteger(4.5));
// console.log(Math.abs(-5));
// console.log(Math.sqrt(9));
// console.log(Math.pow(5,2));
// console.log(Math.round(10.6));
// console.log(Math.ceil(10.3));
// console.log(Math.floor(10.7));
// console.log(Nmae.repeat(10));
// console.log(Nmae.length);
// console.log(Nmae[3]);
// console.log(Nmae.charAt(2));
// console.log(Nmae.indexOf('e'));
// console.log(Nmae.lastIndexOf('i',-2));
// console.log(Nmae.slice(1,5));
// console.log(Nmae.split('',5));
// console.log(Nmae.substring(1,5));
// console.log(Nmae.includes('r',1));
// console.log(Nmae.startsWith('r',1));
// console.log(Nmae.endsWith('i'));


// let name =['ahmd','ali','ibrahim','karem']

// console.log(name.length);
// name.push('merhi');
// name.unshift('qqqqq');
// name.shift();
// name.pop();
// name.splice(1,2,'shift');
// console.log(name);
// let arr1 = ['ahmad', 'ali']
// let arr2 = ['ibrahim', 'merhi']
// arr1+=arr2;
// console.log(arr1);
// // console.log(arr1.concat(arr2, 'mhahd'));
// // console.log(arr1.join('-'));


// let cars = ['BMW', 'MEC', 'TOY'];
// let mod = ['2021' ,'2022' ,'2023'];
// let color = ['rde', 'black', 'brown'];
// let users = ['ahmad', 'mazen',1,2,3, 'ali', 'jammal'];
//  for(let i=0 ;i<cars.length ;i++){
// console.log(`cars:${cars[i]}`)
// for(let j=0; j<mod.length; j++){
//     console.log(`mod:${mod[j]}`)

//     for(let x=0; x<color.length; x++){
//         console.log(`color: ${color[x]}`)
//     }
// }
// console.log('___________');

//  }

//  for(let y=0 ; y<users.length ; y++){

//     console.log(users[y]);
//     if( users[y]=='ali'){
//         break;
//     }
    
//  }

// function day(age){
//   let result = age * 365;
// //   console.log(result)
// return result;
// }
// let days = day(23);
 
// function hour(age){
//     let result = age * 24;
//     // console.log(result)
//     return result;
// }
// let hours = hour(days);
// console.log(hours)


// function hello(name='ahmad', type='ggg', price='30'){
//   console.log(`this is ${name} , ${type} and ${price} `)
// }
// hello('muhammd');

// function clac(...Number){
//  let total=0; 
// for (let i=0; i<Number.length ;i++){
// total+=Number[i];
// }

//   console.log(total);
// }
// clac(4,5,3);
// let btn = document.getElementById('btn');

// console.log('btn')
// // btn.onblur 
// let names = ["ahmad", "ali", "yosef", "majid"];
// let agee = ["20", "21", "22", "23"];
// let hello =(name, agee)=>{

// let div = document.createElement('div');
// let para = document.createElement('h1');
// let age = document.createElement('p');
// let head = document.createTextNode(name);
// let heade = document.createTextNode(agee);
//  let imge = document.createElement('img');
//  imge.src = 'lll.jpg';
//  imge.style.width= '200px';
//  imge.style.height= '200px';
// div.appendChild(para);
// div.appendChild(age);
// div.appendChild(imge);
// para.appendChild(head);
// age.appendChild(heade);

// document.body.appendChild(div);
// console.log(div)
// document.body.style.display="flex";
// document.body.style.gap="5px";

// }

// for(let i =0 ;i<4 ; i++){
//     hello(names[i], agee[i]);
// }
// let dollar = document.getElementById('dollar');
// let syria = document.getElementById('syr');

// dollar.onkeyup = function (){
// syria.value = dollar.value * 10;
// dollar.style.backgroundColor="blue";
// dollar.style.color="white"

// }
// syria.onkeyup = function (){
//         dollar.value = syria.value / 10 ;
// }
// let after = document.getElementById('after');
// let befor = document.getElementById('befor');
// let cont = document.getElementById('cont');
// let hello = document.getElementById('he');
// let conter = document.getElementById('conter');
// conter.style.backgroundColor= "yellow";
// conter.style.height= "200px";
// after.onclick = function(){
//     conter.after(he)
// }
// befor.onclick = function(){
//     conter.before(he)
// }
// cont.onclick = function(){
//     conter.append(he)
// }
// let hello = document.getElementById('hello');
// hello.onclick = function(){
//   hello.classList.add("name");  
// }
// hello.oncontextmenu = function(){
// hello.classList.remove("name");
// }
// hello.onclick = function(){
// hello.classList.toggle("name");

// }


// let btnopen = document.getElementById('open');
// let btnclose = document.getElementById('close');
// let cont = document.getElementById('conter');

// btnopen.onclick = function(){
//     cont.classList.remove('hide');
// btnopen.classList.add('hide');
// btnclose.classList.remove('hide');
// }
// btnclose.onclick = function(){
//     cont.classList.add('hide');
// btnopen.classList.remove('hide');
// btnclose.classList.add('hide');
// }
// const user =[
//     {
//         name:"ali",
//         grade:90,
//         id:1
//     },
//     {
//         name:"ahmad",
//         grade:70,
//         id:2
//     },
//     {
//         name:"yousef",
//         grade:60,
//         id:3,
//     }
// ]
// user.forEach((user,index) =>{
// const ul =document.getElementById('list');
// const li =document.createElement('li');
// ul.appendChild(li);
// li.innerText=user.name;
// const span =document.createElement('span');
// li.appendChild(span);
// span.innerText=user.grade;
// li.style.display="flex";
// li.style.justifyContent='space-between';
// });
// let inp = document.getElementById('txt');
// let btn = document.getElementById('btn');

// window.onload = ()=>{
//     btn.style.background='blue';
//     btn.style.color='white';

// inp.value='test'
// }
// inp.onclick = () =>{
 
//     inp.Placeholder='test'
// }

// let btn = document.getElementById('btn');
// window.onscroll = function(){
//     if(scrollY >= 400){
//         btn.style.display ="block";
//     }
//     else{
//         btn.style.display='none';
//     }
// }
// btn.onclick =function(){
//     scroll({
//         left:0,
//         top:0,
//         behavior:"smooth"
//     })
// }

// window.onload =()=>{
//     num1.focus();
// }

// setInterval(function(){
   
//    calculate();
    
// },5000);



// function calculate(){
// let num1 = Number(document.getElementById('num1').value); 
// let num2 = Number(document.getElementById('num2').value);

// let operator = document.getElementById('operator').value;
// let btn = document.getElementById('btn');
// let result;

  
//      if( operator === 'add'  ){
//          result = num1 + num2;
//     }
    
//     else if( operator  === 'subtract'){
//         result = num1 - num2;
//     }
//     else if( operator === 'multiply'){
//      result = num1 * num2;
//     }
//     else if( operator === 'divide'){
//        result = num1 / num2;


// }
// alert("Result "+ result);
// }

   
// localStorage.name='ahmad';
// console.log(localStorage.name)
// localStorage.user = JSON.stringify([1,2,3]);
// console.log(JSON.parse (localStorage.user))
// localStorage.clear()
// if(localStorage.length >0){
//     document.body.style.background = localStorage.color
// }
// function color (color){
//     localStorage.setItem('color' , color);
//    document. body.style.background = color;
// }


// const numbers = [
//     {
//         name:"ali",
//         grade:65,
//     },
//     {
//         name:"ahmad",
//         grade:75,
//     },
//     {
//         name:"mohammad",
//         grade:85,
//     }

// ];
// const num = numbers.reduce((pre,cur)=> pre+cur.grade,0)
// const total = num/numbers.length
// console.log(total);
// const create = new Date().toLocaleTimeString(); 
// console.log(create)

// const num = numbers.every(s=>s.grade>=60)
// console.log(num) للكل
// const num = numbers.some(s=>s.grade>=60)
// console.log(num) لشخص واحد
// const www = numbers.filter((num) => numbers.grade>=60);
// const yy= numbers.map(num =>{
//     {
//         return{
//             ...num,
//             grade:num.grade +2,
//             name:num.name.toLowerCase()
//         }
//     }
// })

// setTimeout(() => {
//     window.alert('hello')
// },5000);
// let counter =0;

//  const num= setInterval(() => {
//    counter++;
//    console.log(`number:${counter}`)
//    if(counter===5){

//     clearInterval(num);

//    }
 
// },1000);

let currentlight=0;
const lights = [document.getElementById('red'),document.getElementById('yellow'),document.getElementById('green')];

function changelight(){
    lights[currentlight].style.opacity=0.3;
    currentlight=(currentlight+1)%lights.length;
    lights[currentlight].style.opacity=1;
        
    
} 
changelight()
setInterval(changelight,1000)