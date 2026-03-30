// // // console.log(typeof true);
// // // console.log(typeof 123);
// // // console.log(typeof 'Hello');
// // // console.log(typeof null)
// // // console.log(typeof undefined);



// // // let a = 2
// // // let b = 6

// // // console.log(a+b)
// // // console.log(a-b)
// // // console.log(a*b)
// // // console.log(a/b)
// // // console.log(a%b)
// // // console.log(a**b)

// // // Generate the string for me using + operator and template literals
// // // 1. Hi,, my name is (put in your full name) make sure your full name is in
// // // variable and let it first name lastname

// // // let firstName = 'Love'
// // console.log (firstName

// //     function greet(name) {
// //         console.log('Hi, '+ name);
// //     }
// //     let result = greet('Love');
// //     console.log(result);

// //     function addTwoNumbers(a,b) {
// //         return a+b;  
// //     }

// //     let result2 = addTwoNumbers(10, 20);
// //     console.log(result2);

// //     function calcAverageofThreeNumbers(a,b,c){
// //         result(a+b+c) /3;

// //     console.log(calcAverageofThreeNumbers(2, 3, 4));
// //     }

// //     // Arrow function
// //     const great = () => {
// //         console.log('Hello');
// //     };

// //     // function expression
// //     const hey = function (){
// //     };

// //     // function Declaration
// //     function sum(a, b) {
// //         return a + b;
// //     }

// //     // write a code to print fizzbuzz
// //     // print fizz if number is divisible by 5
// //     // print buzz if number is divisible by 3
// //     // print fizbuzz if number is divisible by 5 and 3

// //     let number = 3
// //     if(number % 3 ==0) {
// //         console.log('Buzz');
// //     }else if (number % 5 ==0) {
// //         console.log('Fizz');
// //     }else if (number % 3 == 0 && number % 5 ==0) {
// //         console.log('fizzBuzz');

// //     }


//  const arr = ['john', 'doe', 'jack', 'jane'];

//  // write a function to alert the name jack when it is being checked during the loop

//  function alertjack(arr) {
//    for (let i = 0; i < arr.length; i++) {
//       if (arr[i] === 'jack') {
//          alert(arr[i]);
//       }
//    }
//  }
//  alertjack(arr);



//  const number = ['a', 'b', 'c', 'd'];

//  const person = {
//    address: {
//       city: 'lagos',
//       country: 'Nigeria',
//    },
//    name: 'ola',
//    skills: ['html', 'css', 'js'],
//  };
//    const [w, x, y, z] = number;
   
//    console.log(w);
//    console.log(x);
//    console.log(y);
//    console.log(z);

//    const { adress, name, skills,} = person;
//    const { city, country } = address;
//    const {a, b, c} = skills;

//    console.log(city);
//    console.log(country);
//    console.log(name);
//    console.log(a);
//    console.log(b);
//    console.log(c);
   


//  const [first, second, third, fourth] = number;
//  console.log(first, second, third, fourth);

//  // Reverse a String //
//  const greet = "hello"
//  let reverseStr = '';

//  for (let i = greet.length - 1; i >=0; i--) {
//    reverseStr += greet[i];
//  }
// console.log(reverseStr)


//  //  Remove Vowels //
//  const str = 'javascript' 
//  const vowels = 'aeiou'
//   let result = '';

//   for (let i =0; i < str.length; i++) {
//     if (!vowels.includes(str[i])) {
//       result += str[i];
//     }
//   }
//   console.log(result)

//   // Count Character (excluding spaces)
//    const char = 'hello world';
//   let count = 0;

//   for (let i = 0; i < char.length; i++) {
//     if (char[i] !== ' ') {
//       count++;
//     }
//   }
//   console.log(count);

// //  // Find the smallest Number //
// //  const number = [3, 5, 1, 8];
// //   const arr = number.sort((a, b) => a-b);

// //   console.log(arr[0]);

//  // Sum of Array//
// const array = [1, 2, 3, 4];
// let sum = 0;

// for (let i = 0; i < array.length; i++) {
//   sum += array[i];
// }
// console.log(sum);


//  // how to remove duplicate//
//  const arr= [1, 2, 2, 3];
//  const arrSet = new Set(arr);
//  console.log([...arrSet]);

//  // Even or Odd //
// const nomba = 4;
// if (nomba % 2 === 0) {
//   console.log(`${nomba} is even`)
//  } else {
//     console.log(`${nomba} is odd`) // output: 4 is even
//   }

//   const nombas = 7;
//   if (nombas % 2 === 0) {
//     console.log(`${nombas} is even`);
//   } else {
//     console.log(`${nombas} is odd`); // output: 7 is odd
//   }

//  // how to multiply numbers //
//  const multiply = (a, b) => {
//     console.log(a * b);
//  };
//  multiply(3, 4)

//  // how to get object value //
//  const person = { name: 'Elijah', age: 21 };
//  function getValue(name, age) {
//   return name[age];
//  }
   
//  console.log(getValue(person, 'name'));
//  console.log(getValue(person, 'age'));

//  // Count Object Properties //
//  const obj = { a: 1, b: 2, c: 3 };
//  const countPropers = (object) => object.keys(object).length;

//  console.log(countProps(obj));


// // 1 Capitalize the first letter of every word "how are you"  "How Are You"
// const str = 'how are you';
// let srArr = str.split(' ');


// for (let i = 0; i < srArr.length; i++) {
//     srArr[i] = srArr[i][0].toUpperCase() + srArr[i].slice(1);
// }
// srArr = srArr.join(' ');
// console.log(srArr);

//Remove all vowels and return the number of vowels removed
//"hello world" { result: "hll wrld", count: 3 }//

// function removevowels(str){
//     const vowels = "aieou";
//     let vowelcounts = 0;
//     let result = '';
//     for(let char of str){
//         if (vowels.includes(char)){
//             vowelcounts++;
//         }else {
//             result += char;
//         }
//     }
//     return{result,vowelcounts}   
    
// }
// const str = "hello world"
// const {result,vowelcounts} = removevowels(str)
// console.log(vowelcounts);


// flatten an array by one level only//


//repeat letters based on position and format them//
//"abcd" "A-Bb-Ccc-Dddd"//

// const str = 'abcd';
// let res = '';
// let dash ='-';

// for (let i = 0; i < str.length; i++) {
//     res += str[i].toUpperCase() + str[i].repeat(i);
//     res += dash ;
// }
// console.log(res);


//return an object counting how many times each element appears//
//["a", "b", "a",] {a: 2, b: 1}//

const string = ['a', 'b', 'a'];
const result = {};

for (let i = 0; i < string.length; i++) {
    let char = string[i];

    if (result[char]) {
        result[char]++;
    } else {
        result[char] = 1;
    }   
}
console.log(result);


// let string = ['a', 'b', 'a'];
// let result = {};

// for(let i = 0; i < string.length; i++) {
//     let char = string[i];
// }
// if(re sult[])