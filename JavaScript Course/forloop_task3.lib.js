/**
 * Prints multiples of 2 for numbers from a start to an end value.
 * @param {number} start - The starting number of the loop.
 * @param {number} end - The ending number of the loop.
 */
function printMultiplesOfTwo(start, end) {
  for (let i = start; i <= end; i++) {
    console.log(i * 2);
  }
}

module.exports = { printMultiplesOfTwo };
