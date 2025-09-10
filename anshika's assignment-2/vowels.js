// Q6. Count Vowels in String
function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) 
        count++;
  }
  return count;
}
console.log( countVowels("Hello World"));