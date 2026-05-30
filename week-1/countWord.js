// 3 A function that counts how many times a word appears in a sentence
const countWord = (sentence, word) => {
  let count = 0;
  sentence = sentence.split(" ");
  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] == word) {
      count++;
    }
  }
  return count;
};
console.log(countWord("the cat sat on the mat", "the"));
