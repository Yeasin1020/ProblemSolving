const people = [
	{ name: "Yeasin", age: 22, gender: "male" },
	{ name: "Uzzal", age: 22, gender: "male" },
	{ name: "Fatima", age: 22, gender: "female" },
	{ name: "Tuli", age: 23, gender: "female" },
	{ name: "Jamal", age: 35, gender: "male" },
];

function updateAgeByName(arr, personName, newAge) {
	const person = arr.find(p => p.name === personName);
	if (person) {
		person.age = newAge;
	}
	return arr;
}


const updatedPeople = updateAgeByName(people, "Yeasin", 25);
console.log(updatedPeople);
