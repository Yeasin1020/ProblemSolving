const people = [
	{ name: "Yeasin", age: 22, gender: "male" },
	{ name: "Uzzal", age: 22, gender: "male" },
	{ name: "Fatima", age: 22, gender: "female" },
	{ name: "Tuli", age: 23, gender: "female" },
	{ name: "Jamal", age: 35, gender: "male" },
];


function getMaleNames(people) {
	return people
		.filter(person => person.gender !== "female")
		.map(person => person.name);
}

const result = getMaleNames(people);
console.log(result);  
