function reverseString(str) {
  // Base case
  if (str === "" || str.length === 1) {
    return str;
  }

  // Recursive case
  return reverseString(str.slice(1)) + str[0];
}

module.exports = reverseString;
