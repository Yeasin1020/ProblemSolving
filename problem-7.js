function isLeapYear(year) {

	if (year % 4 === 0 || year % 400 === 0) {
		console.log(`${year} is a leap year.`);
	} else {
		console.log(`${year} is NOT a leap year.`);
	}
}


isLeapYear(2025)
