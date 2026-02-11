// 🧠 JavaScript Practice Tasks — Level Challenge

// 1️⃣ Create a variable of type STRING and store a NUMBER inside it.
// Then use the typeof operator to check its data type.

let a = "Abdullah";
let b = 9;

console.log("String + Number Result:", a + b);
console.log("Type of result:", typeof (a + b));


// 2️⃣ Create a CONST object in JavaScript.
// Try to change the whole object into a number later.

const v = {
    Name: "Abdullah",
    age: -1,
    gender: "MALE"
};

// v = 56; ❌ Not allowed (const cannot be reassigned)

// Adding new key (allowed)
v["Last Name"] = "Hussain";

console.log("Object v:", v);


// 3️⃣ Dictionary Program (Word Meaning Dictionary)

const dic = {
    Name: "Name refers to the identification call of an indivisual",
    Gamer: "A Gamer is the person who denotes his life for gaming and games 24/7 drastically",
    Singer: "A singer is a person Who speaks a mix of word simultaneously with a beat on the back",
    Youtuber: "A youtuber is known as the person who makes content and push it on youtuber(A platform for streaming vids)",
    cristiano: "Cristiano Ronaldo also known as CR7 the best player of football the goat the legend the greatest of all time at his peak no one would dare to face him which would make him unbeatable"
};

console.log("Meaning of Name:", dic.Name);
