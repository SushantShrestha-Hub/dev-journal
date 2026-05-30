// 2 A function that reverses a string without using .reverse()
const reverseString = (str) => {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
};

console.log(reverseString("hello"));
