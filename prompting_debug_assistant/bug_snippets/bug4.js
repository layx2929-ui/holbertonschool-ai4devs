let numbers = [10, 20, 30, 40, 50];
let result = [];

console.log("Original array:", numbers);

for (let i = 0; i < numbers.length - 1; i++) {
    result.push(numbers[i]);
}

console.log("Processed array:", result);
console.log("Original length:", numbers.length);
console.log("New length:", result.length);

if (result.length < numbers.length) {
    console.log("Some elements are missing!");
}

console.log("Processing completed.");