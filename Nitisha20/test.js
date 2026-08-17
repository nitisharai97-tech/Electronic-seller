// let num=Number(prompt("Enter a Number:"));
// num%2==0
//     ?console.log("Even Number:",num)
//     :console.log("Odd number:",num);

// let a=Number(prompt("Enter first number:"));
// let b=Number(prompt("Enter second number:"));
// let c=Number(prompt("Enter third number:"));
// if (a>=b && a>=c){
//     console.log("a is largest:",a);
// }
//  else if (b>=a && b>=c){
//         console.log("b is largest:",b);
//     }
//  else{
//         console.log("c is largest:",c);
//  }
// let a=Number(prompt("Enter a number:"));
// let b=Number(prompt("Enter second number:"));
// console.log("a:",a);
// console.log("b:",b);
// let temp=a;
// a=b;
// b=temp;
// console.log("a:",a);
// console.log("b:",b);
// let a=Number(prompt("Enter a number:"));
// let b=Number(prompt("Enter second number:"));
// console.log("a:",a);
// console.log("b:",b);
// a=a+b;
// b=a-b;
// a=a-b;
// console.log("a:",a);
// console.log("b:",b);

// let num=Number(prompt("Enter n natural number:"));
// let sum=0;
// for(let i=1;i<=num;i++){
//     sum+=i;
// }
//  console.log("Sum of n natural number:",sum);

// let day=Number(prompt("Enter a number:"));
// let dayname;

// switch(day){
//     case 1:
//     dayname="Monday";
//     break;

//     case 2:
//     dayname="Tuesday";
//     break;
    
//     case 3:
//     dayname="Wednesday";
//     break;
     
//     case 4:
//     dayname="Thursday";
//     break;
 
//     case 5:
//     dayname="Friday";
//     break;

//     case 6:
//     dayname="Saturday";
//     break;

//     case 7:
//     dayname="Sunday";
//     break;
// }
// console.log(dayname);

// let num=Number(prompt("Enter a Number:"));
// let num1=Number(prompt("Enter second Number:"));
// let  operator=prompt("Enter operator(+,-,/,*,)");

//  switch(operator){
//     case "+":
//         console.log("result=" +(num+num1));
//         break;

//     case "-":
//         console.log("result="+(num-num1));
//         break;
        
//     case "*":
//         console.log("result="+(num*num1));
//         break;

//     case "/":
//         console.log("result="+(num/num1));
//         break;

//       default:
//         console.log("Invalid value enter");
        
//     }
 

// let p=Number(prompt("Enter Principle:"));
// let r=Number(prompt("Enter Rate:"));
// let t=Number(prompt("Enter Time:"));
// let simpleinterest;
// simpleinterest=p*r*t/100;
// console.log("Simple Interest:",simpleinterest);

// for(let i=0;i<=100;i++){
//     if(i%2==0){
//        console.log(i);
//     }
// }
// for(let i=0;i<=100;i++){
//     if(i%2!=0){
//        console.log(i);
//     }
// }
// let num=Number(prompt("Enter a number:"));
// let fact=1;
// for (let i=1;i<=num;i++){
//     fact=fact*i;

// }
//console.log("Factorial:",fact);

// let num=Number(prompt("Enter nth term:"));
// let n=0,n1=1;
// console.log("Fibonacci Series");
// for(let i=1;i<=num;i++){
//     console.log(n);
//     let fib=n+n1;
//     n=n1;
//     n1=fib;
// }

// let score=Number(prompt("Enter a Marks:"));
// let grade;
// if(score>=90){
//     grade="A";
// } else if(score>=80){
//     grade="B"
// }else if(score>=70){
//     grade="C"
// }else if(score>=60){
//     grade="D"
// }else if(score>=50){
//     grade="E"
// }else{
//     grade="F"
// }
// console.log("Score",score);
// console.log("Grade",grade);

// let num=Number(prompt("Enter a Number"));
// let a=num;
// let reverse=0;
// while(num>0){
//     reverse=reverse*10+(num%10);
//     num=Math.floor(num/10);
// }
// if(a==reverse){
//     console.log("Number is palindrome:",a);
// }else{
//     console.log("Number is not Palindrome:",a);
// }

// let num=Number(prompt("Enter a Number"));
// let reverse=0;

// while(num>0){
//     reverse=reverse*10+(num%10);
//     num=Math.floor(num/10);
// }
// console.log("Reverse Number:",reverse);

// let num=Number(prompt("Enter a number:"));
// let a=num;
// let sum=0;
// while (num>0) {
//     sum=sum+((num%10)**a.toString().length);
//     num=Math.floor(num/10);
// }

// if(sum==a){
//     console.log("No. is an Armstrong number:",a);
// } else {
//     console.log("No. is not an Armstrong number:",a);
// }

// let num=Number(prompt("Enter a number:"));
// let a=num;
// let temp=num;
// let count=0;
// let sum=0;
// while(temp>0){
//     count++;
//     temp=Math.floor(temp/10);
// }
// while (num>0) {
//     sum=sum+((num%10)**count);
//     num=Math.floor(num/10);
// }

// if(sum==a){
//     console.log("No. is an Armstrong number:",a);
// } else {
//     console.log("No. is not an Armstrong number:",a);
// }

// let num=Number(prompt("Enter a number:"));
// let count=0;

// for (let i=1;i<=num;i++){
//     if (num%i==0) {
//         count++;
//     }
// }
// if (count==2) {
//     console.log("No. is a Prime Number:",num);
// } else {
//     console.log("No. is not a Prime Number:",num);
// }

// // 1. WAP to compare two strings
// let str1 = "hello";
// let str2 = "hello";

// if (str1 === str2) {
//     console.log("Strings are equal");
// } else {
//     console.log("Strings are not equal");
// }

// // 2. WAP to count number of words in a sentence
// let sentence = "JavaScript is easy to learn";

// let words = sentence.trim().split(" ");
// let countno=words.length;
// console.log("Number of words =", countno);

// // 3. WAP to replace a string
// let text = "I like mango";
// let newText = text.replace("mango", "apple");

// console.log(newText);

// // 4. WAP to count number of vowels
// let str4 = "JavaScript";
// let count = 0;

// for (let ch of str4.toLowerCase()) {
//     if ("aeiouAEIOU".includes(ch)) {
//         count++;
//     }
// }

// console.log("Vowels =", count);

// //5. Check whether given string is palindrome or not
// let string =(prompt("Enter a String"));

// let reversed = string.split("").reverse().join("");

// if (string === reversed) {
//     console.log("Palindrome");
// } else {
//     console.log("Not Palindrome");
// }

// // 6. WAP to reverse a string
// let str5 = "JavaScript";

// let reverse = str5.split("").reverse().join("");

// console.log(reverse);

// // 7. Find length of given string
// let str6 = "JavaScript";

// console.log("Length =", str6.length);

// // 8. Convert upper case and lower case
// let str7 = "JavaScript";

// console.log("Upper Case =", str7.toUpperCase());
// console.log("Lower Case =", str7.toLowerCase());

// // 9. Merge two or more strings
// let str8 = "Hello";
// let str9 = "World";
// let str10 = "JavaScript";

// let merged = str8 + " " + str9 + " " + str10;

// console.log(merged);

// // 10. WAP to convert first letter into capital
// let str11 = "javascript is easy";

// let result = str11.charAt(0).toUpperCase() + str11.slice(1);

// console.log(result);

// // 1. WAP to find sum of array elements and calculate average
// let marks = [87, 98, 49, 99, 50];
// let sum = 0;
// for (let i of marks) {
//     sum +=i;
// }
// console.log(`Sum of Array=${sum}`);
// let average = sum /marks.length;
// console.log(`Average marks=${average}`);

// // 2. WAP to find largest and smallest element in array
// let arr = [12, 45, 7, 89, 23];

// let largest = arr[0];
// let smallest = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         largest = arr[i];
//     }

//     if (arr[i] < smallest) {
//         smallest = arr[i];
//     }
// }

// console.log("Largest =", largest);
// console.log("Smallest =", smallest);

// // 3. Reverse of array elements
// let arr1 = [1, 2, 3, 4, 5];

// let reverseArr = arr1.reverse();

// console.log(reverseArr);

// // 4. Sorting of array elements
// let arr2 = [50, 10, 40, 20, 30];

// arr2.sort(function(a, b) {
//     return a - b;
// });

// console.log(arr2);

// // 5. WAP to search an element in array
// let arr3 = [10, 20, 30, 40, 50];

// let search = 30;

// if (arr3.includes(search)) {
//     console.log("Element found");
// } else {
//     console.log("Element not found");
// }

// // 6. Merge two or more arrays
// let arr4 = [1, 2, 3];
// let arr5 = [4, 5, 6];
// let arr6 = [7, 8];

// let merged = arr4.concat(arr5, arr6);

// console.log(merged);

// // 7. WAP to find even and odd numbers in array
// let arr7 = [54,36,33,7,45,42,4];

// let even = [];
// let odd = [];

// for (let i = 0; i < arr.length; i++) {
//     if (arr7[i] % 2 === 0) {
//         even.push(arr[i]);
//     } else {
//         odd.push(arr[i]);
//     }
// }

// console.log("Even Numbers =", even);
// console.log("Odd Numbers =", odd);

// // 8. Print array in reverse order
// let arr8 = [10, 20, 30, 40, 50];

// for (let i = arr8.length - 1; i >= 0; i--) {
//     console.log(arr8[i]);
// }

// // 9. WAP to find 2nd largest element
// let arr9 = [10, 50, 20, 80, 60];

// arr9.sort(function(a, b) {
//     return b - a;
// });

// console.log("2nd Largest =", arr9[1]);

// // 10. Delete an array element
// let array = [10, 20, 30, 40, 50];

// array.splice(2, 1);

// console.log(array);

// // 11. Insert element into array
// let arr10 = [10, 20, 40, 50];

// arr10.splice(2, 0, 30);

// console.log(arr10);