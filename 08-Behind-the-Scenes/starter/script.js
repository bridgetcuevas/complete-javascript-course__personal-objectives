'use strict';

// spaghetti scope

// function calcAge(birthYear) {
//     const age = 2025 - birthYear;

//     function printAge() {
//         let output = `${firstName} is ${age}, born in ${birthYear}`
//         console.log(output)

//         if (birthYear >= 1981 && birthYear <= 1996) {
//             var millenial = true;
//             // creating new variable with same name as outer scopes variable
//             const firstName = 'George';
//             const string = `Oh, you are a millenial, ${firstName}`
//             console.log(string)

//             // function add(a,b) {
//             //     return a + b
//             // }

//             // reassinging outer scope's variable 
//             output = 'NEW OUTPUT !!!';
//         }
//         // console.log(millenial)
//         // console.log(output)
//         // console.log(string)
//         // console.log(add(2, 3))
//     }
//     printAge() 
     
//     return age;
// }


// const firstName = 'Bridge';
// calcAge(1990);

// hoisting
// function declarations vs function expressions and arrows - hoisting
// TDZ - temporal dead zone

// variables
// console.log(me) // hoisted but undefined
// console.log(job) // uncaught referenceError: Cannot access 'job' before initialization TDZ
// console.log(year) // uncaught referenceError: Cannot access 'year' before initialization TDZ

// var me = 'Bridge';
// let job = 'fe lala';
// const year = 1990;

// functions
// console.log(addDeclaration(2, 3)) // 5
// console.log(addExpression(2, 3)) // uncaught referenceError: Cannot access 'addExpression' before initialization TDZ
// console.log(addArrow(2, 3)) // hoisted but undefined - Uncaught TypeError: addArrow is not a function

// function addDeclaration(a, b) {
//     return a + b;
// }

// const addExpression = function (a, b) {
//     return a + b;
// }

// var addArrow = (a, b) => a + b;

// Example
// if(!numProducts) deleteShoppingCart(); // console log executed as var numProducts is undefined

// var numProducts = 10; 

// function deleteShoppingCart() {
//     console.log('All products deleted !! Yee Haww')
// }


// Example
// var x = 1;
// let y = 2;
// const z = 3;

// -- look in console window object
// -- x: 1
// let and const do not create properties on window object

// console.log(x === window.x) // true
// console.log(y === window.y) // false
// console.log(z === window.z) // false





// console.log(this) // Window object

// const calcAge2 = function(birthYear) {
//     console.log(2025 - birthYear) // 35
//     console.log(this) // undefined
// }
// calcAge2(1990) 

// arrow functions --> lexical this !!
// const calcAgeArrow2 = (birthYear) => {
//     console.log(2025 - birthYear) // 35
//     console.log(this) // Window (uses 'this' of parent scope)
// }
// calcAgeArrow2(1990) 

// const bridge = {
//     year: 1990,
//     calcAge2: function() {
//         console.log(this) // bridge object - bridge is owner of object
//         console.log(2025 - this.year); // 35
//     },

//     greet: () => console.log(`Hey ${this.firstName}`)
// }

// bridge.calcAge2(1990) // 35
// // bridge.greet() // Hey undefined - arrow function does not get its own this


// const coolGuy = {
//     year: 2017,
// }
// coolGuy.calcAge2 = bridge.calcAge2;
// coolGuy.calcAge2()

// const f = bridge.calcAge2;
// f(); // undefined - not attached to any object - no owner 
// var firstName = 'Lucy lala'; - creates variable on global object 

const bridge = {
    firstName: 'Bridge',
    year: 1990,
    calcAge: function () {
        console.log(2025 - this.year); // 35
        
        // Solution 1
        // const self = this; // still have access the this of bridge
        // const isMillenial = function () {
        //     console.log(self);
        //     console.log(self.year >= 1981 && self.year <= 1996);
        // }

        // Solution 2
        const isMillenial = () => { // will inherit this from  parent scope bridge
            console.log(this);
            console.log(this.year >= 1981 && this.year <= 1996);
        }
        isMillenial();
    },

    greet: () => {
        console.log(this);
        // essentially window.firstName
        console.log(`Hey ${this.firstName}`);   
    }
    // greet: function() { console.log(`Hey ${this.firstName}`)} // references bridge object firstName
}

// bridge.greet() // Hey undefined - arrow function does not get its  own this - object literal - ref var firstName above
// bridge.calcAge();

const addExpression = function (a,b) {
    console.log(arguments) // regular function does get arguments keyword 
    return a + b;
}
// addExpression(2, 5);
// addExpression(2, 5, 8, 12);

var addArrow = (a,b) => {
    console.log(arguments) // arrow function does not get arguments keyword 
    return a + b
};
// addArrow(2, 5)

//////
// object references in practice (shallow vs deep copies)

const heidiOne = {
    firstName: 'Heidi',
    lastName: 'san',
    age: '5',
};

function adoptDog(ogDog, newLasName) {
    ogDog.lastName = newLasName;
    return ogDog;
}

const adoptedDog = adoptDog(heidiOne, 'Nederlof');

// const adoptedHeidi = heidiOne;
// adoptedHeidi.lasName = 'Nederlof';

// console.log('before: ', heidiOne);
// console.log('after: ', adoptedHeidi);

const heidi = {
    firstName: 'Heidi',
    lastName: 'san',
    age: '5',
    accessories: ['birth-certificate'] 
};

// shallow copy 
const heidiCopy = { ...heidi };
heidiCopy.lasName = 'Nederlof';

// console.log(heidi, heidiCopy);

// heidiCopy.accessories.push('adoption-papers');
// heidiCopy.accessories.push('collar');


// console.log('before: ', heidi);
// console.log('after: ', heidiCopy);

// deep clone
const heidiClone = structuredClone(heidi);
heidiClone.accessories.push('adoption-papers');
heidiClone.accessories.push('collar');

console.log('og: ', heidi);
console.log('clone: ', heidiClone);


