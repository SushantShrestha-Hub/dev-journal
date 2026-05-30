// 1 A function that returns all even numbers from an array
const getEvenNumbers = (numbers) => {
  let result = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      result.push(numbers[i]);
    }
  }
  return result;
};

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8]));