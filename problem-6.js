const numbers = [0, 1, 2, 3, 4, 5, 6, 20, 8, 9, 10];

function sumEvenNumbers(number) {

	return number.reduce((sum, num) => {

		if (num % 2 === 0) {
			return sum + num;
		}
		return sum;
	});
}

const totalEvenSum = sumEvenNumbers(numbers);
console.log(totalEvenSum);
