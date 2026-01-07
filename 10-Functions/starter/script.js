'use strict';

const bookings = [];

const createBooking = function(
    flightNumber,
    // ES6
    numberPassengers = 1,
    price = 199 * numberPassengers,
) {
    // ES5
    // numberPassengers = numberPassengers || 1;
    // price = price || 199;

    const booking = {
        flightNumber,
        numberPassengers,
        price,
    }
    console.log(booking);
    bookings.push(booking)
}

// createBooking('LM12345', 2, 900)
// createBooking('LM12345', 7)

//

const flight = 'LM123456';
const bridge = {
    name: 'Bridget Nederlof',
    passport: '1234567890',
};

const checkIn = function (flightNumber, passenger) {
    flightNumber = 'VG098';
    passenger.name = 'Mrs.' + passenger.name;

    if(passenger.passenger === '1234567890') {
        alert('checked in huzzahhhh');
    } else {
        alert('oh no not checked in! not the right passport number!');
    }
}

// checkIn(flight, bridge);
// console.log(flight);
// console.log(bridge);

// this is the same as doing
// const flightNumber = flight;
// const passenger = bridge;

const newPassport = function (person) {
    person.passport = Math.trunc(Math.random() * 1000000000);
}

newPassport(bridge);
// checkIn(flight, bridge);

//

const oneWord = function (string) {
    return string.replace(/ /g, '').toLowerCase();
};

const upperFirstWord = function (string) {
    const [first, ...others] = string.split(' ');

    return [first.toUpperCase(), ...others].join(' ');
}

// Higher order function!!
const transformer = function (string, callbackFunction) {
    console.log(`Original string: ${string}`);
    console.log(`Transformed string: ${callbackFunction(string)}`);

    console.log(`Transformed by: ${callbackFunction.name}`);
};

// JS uses callbacks alllll the time
const sakiPerString = function () {
    console.log('🍶');
};

document.body.addEventListener('click', sakiPerString);
// ['bridge', 'lala', 'birthday'].forEach(sakiPerString);

// functions returning functions/ closures 

const greet = function (greeting) {
    return function (niceName) {
        console.log(`${greeting} ${niceName}`);
    }
};
// Closures allow returned functions to access variables from their outer function's scope.
const greeterHeyHowdyHey = greet('Hey Howdy Hey');
// greeterHeyHowdyHey('ootje');
// greeterHeyHowdyHey('heidi');

// or
// greet('howdy')('woody');
// Arrow functions provide a concise syntax for writing functions that return other functions.
const arrowGreet = greeting => niceName => console.log(`${greeting} ${niceName}`)
// arrowGreet('Hello')('ief');

// 
const lufthansa = {
    airline: 'Lufthansa',
    iataCode: 'LH',
    bookings: [],
    // book: function() {}
    book(flightNumber, firstName) {
        console.log(
            `${firstName} booked a seat on ${this.airline}
            flight ${this.iataCode}${flightNumber}`
        );
        this.bookings.push({flight: `${this.iataCode}${flightNumber}`, firstName});
    },
};

// lufthansa.book(123, 'Bridge Lala');
// lufthansa.book(123, 'Ief Lala');
// console.log(luftlansa);

const euroWings = {
    airline: 'EuroWings',
    iataCode: 'EW',
    bookings: []
};

const book = lufthansa.book;

// this doesnt work
// book(109, 'Panda Lala');

// call method
// manually and explicitly set the this keyword of any function we call
// book.call(euroWings, 109, 'Panda Lala');
// console.log(euroWings);

// book.call(lufthansa, 234, 'tiger man');
// console.log(lufthansa);

const swiss = {
    airline: 'Swiss Air Lines',
    iataCode: 'SX',
    bookings: []
};

// book.call(swiss, 888, 'tiger man');

// apply method
const flightData = [99, 'Panda Lala'];
// book.apply(swiss, flightData)
// console.log(swiss);

// same as apply method but with spread operator 
// book.call(swiss, ...flightData)

// bind method

const bookEW = book.bind(euroWings);
const bookLH = book.bind(lufthansa);
const bookLX = book.bind(swiss);

// bookEW(23, 'Panda man');
const bookE23 = book.bind(euroWings, 23);
// bookE23('tiger guy');
// bookE23('a nice woman');

//with event listeners
lufthansa.planes = 300
lufthansa.buyPlane = function () {
    console.log(this);

    this.planes ++
    console.log(this.planes);
};
// now this keyword points to buy button - '.buy' - lufthansa.buyPlane
document.querySelector('.buy').addEventListener('click', lufthansa.buyPlane.bind(lufthansa));

//

// partial application (preset parameters)
const addTax = (rate, value) => value + value * rate;
// console.log(addTax(0.1, 200));

// default rate of 0.23
const addVAT = addTax.bind(null, 0.23);
// addVAT = value => value + value * 0.23;

// console.log(addVAT(100));
// console.log(addVAT(23));

const addTaxRate = function(rate) {
    return function(value) {
        return value + value * rate
    }
}

const addVAT2 = addTaxRate(0.23);

// console.log(addVAT2(100));
// console.log(addVAT2(23));

//

// Immediately invoked function expressions (IIFE)
// (function () {
//     console.log('This will never run again')
//     const isPrivate = 23;
// })

// (()=> console.log( 'This will ALSO never run again'))();

// {
//     const isPrivate = 23;
//     var notPrivate = 46;
// }

// console.log(isPrivate);
// console.log(notPrivate);

//

// CLOSURES

// A closure is the closed-over variable environment of the execution context in which a function was created, even after that execution context is gone

// A closure gives a function access to all the variables of its parent function, even after that parent function has returned. The function keeps a reference to its outer scope, which preserves the scope chain throughout time.

// A closure makes sure that a function doesn't loose connection to variables that existed at the function's birth place;

// A closure is like a backpack that a function carries around wherever it goes. This backpack has all the variables that were present in the environment where the function was created.

// We do NOT have to manually create closures, this is a Javascript feature that happens automatically. We can't even
// access closed-over variables explicitly a closure is NOT tangible Javascript object.

const secureBooking = function () {
    let passengerCount = 0;

    return function () {
        passengerCount++;
        console.log(`${passengerCount} passengers`);
    };
};

const booker = secureBooking();

// booker();
// booker();
// booker();

// console.dir(booker);

//

// closures continued

// Example 1

let f;

const g = function () {
    const a = 23;
    f = function () {
        console.log(a * 2);
    };
};

const h = function () {
    const b = 777;
    f = function () {
        console.log(b * 2);
    };
};

// g();
// f();
// console.dir(f); // [[Scopes]] Closure (g) {b: 46}

// reassigning f function 
// h();
// f();
// console.dir(f); // [[Scopes]] Closure (h) {b: 1554}

// Example 2
const boardPassengers = function (numberOfPassengers, wait) {
    const perGroup = numberOfPassengers / 3

    setTimeout(function () {
        console.log(`were now boarding all ${numberOfPassengers} passengers`);

        console.log(`there are 3 groups, each with ${perGroup} passengers`);

    }, wait * 100);

    console.log(`will start boarding in ${wait} seconds`);
}

const perGroup = 1000; // will ignore and take 'perGroup' from closure
boardPassengers(180, 3);


// challenge

(function () {
    const header = document.querySelector('h1');
    header.style.color = 'salmon';
    
   const sakittome = function () {
        header.style.color = 'cornflowerblue';
    }

    document.body.addEventListener('click', sakittome);
})();

