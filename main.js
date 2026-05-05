/*
Task 1: Adding and Removing Elements
*/
let fruits = ["apple", "banana", "cherry"];

fruits.push("orange");
fruits.shift();
fruits.unshift("grape");
console.log(fruits);

/* 
Task 2: Query and Access
*/
let colors = ["red", "blue", "green", "blue", "yellow"];

let includeResults = console.log(colors.includes("blue"));//true
let firstIndex = console.log(colors.indexOf("blue"));//1
let lastIndex = console.log(colors.lastIndexOf("blue"));//3



