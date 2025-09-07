const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function removeDuplicates(arr) {
  let unique = [...new Set(arr)];
  unique.sort((a, b) => a - b);
  return unique;
}

rl.question("Enter numbers separated by spaces: ", (answer) => {
  let arr = answer.split(" ").map(Number);
  console.log("Input array:", arr);
  console.log("Output array:", removeDuplicates(arr));
  rl.close();
});
