// nested objects = objects inside of other objects.
//              allows you to represent more complext data structures
//              Child object is enclosed by a Parent Object

//              Person{Address{}, contactInfo{}}
//              ShoppingCart{Keyboard{}, Mouse{}, Monitor{}}

// const person = {
//     fullName: "Messi Leo",
//     age: 39,
//     isGoat: true,
//     hobbies: ["Soccer", "Cooking", "Fishing"],
//     address: {
//         street: "123 Conch St.",
//         city: "Barcelona",
//         country: "Spain"
//     }
// }

// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isGoat);
// console.log(person.hobbies[2]);
// // console.log(person.address.street);
// // console.log(person.address.city);
// // console.log(person.address.country)

// for(const property in person.address){
//     console.log(person.address[property])
// }

// class Person{
//     constructor(name, age, ...address){
//         this.name = name;
//         this.age = age;
//         this.address = new Address(...address);
//     }
// }
// class Address{
//     constructor(street, city, country){
//         this.street = street;
//         this.city = city;
//         this.country = country;
//     }
// }

// const person1 = new Person("Messi", 39, "124 Conch St.", "Barcelona", "Spain");
// const person2 = new Person("Chivorn", 20, "123 Conch St.", "Phnom Penh", "Cambodia");
// const person3 = new Person("LY", 20, "123 Conch St.", "Phnom Penh", "Cambodia");

// console.log(person1);
// console.log(person2);
// console.log(person3);

// const profile = {
//     name: "Chivorn",
//     campus: {
//         building: "Main Hall",
//         // room: "D28",  missing room object 
//     },
// };

// // ?. prevents a TypeError, and ?? supplies a clean fallback
// const room = profile.campus?.room ?? "Unassigned";
// console.log(room); // unassigned

// const updated = {
//     ...profile,
//     campus: {
//         ...profile.campus,
//         building: "Science Wing",
//     },
// };

// console.log(profile.campus.buidling);
// console.log(updated.campus.building);


const booking = {
    id: "BK-104",
    guest: {
        name: "Mara",
        contact: {
            email: "mara@example.com"
        },
    },
    room: {
        type: "Standard",
        rate: 45,
    },
};
const phone = booking.guest?.contact?.phone ?? "No Phone";
console.log(phone);

const updatedBooking = {
    ...booking,
    room: {
        ...booking.room,
        rate: 55,
    },
};

// Dynamic key read 
const key = "type";
const roomType = booking.room[key];
console.log(roomType);
