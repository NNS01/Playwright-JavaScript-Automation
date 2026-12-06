/*
JavaScript Array Methods

Methods that change the original array:
push, pop, unshift, shift, splice, reverse, sort, fill, copyWithin

Methods that return a new array or value without changing the original:
concat, slice, join, map, filter, reduce, reduceRight, find, findIndex,
findLast, findLastIndex, every, some, toSorted, toReversed, toSpliced,
with, flat, flatMap

Includes and index methods:
includes, indexOf, lastIndexOf
*/

console.log("===== Array Methods Examples =====");

// Creation and static methods
// Array(): creates an empty array.
// Array(length): creates an array with empty slots.
// Array(values): creates an array with the supplied values.
// Array.of(): creates an array from arguments.
// Array.from(): converts iterable or array-like values into an array.
// Array.isArray(): checks whether a value is an array.
console.log("\n--- Creation and static methods ---");
console.log("Array():", Array());
console.log("Array(3):", Array(3));
console.log("Array(1, 2, 3):", Array(1, 2, 3));
console.log("Array.of(1, 2, 3):", Array.of(1, 2, 3));
console.log("Array.from('Playwright'):", Array.from("Playwright"));
console.log("Array.from({ 0: 'a', 1: 'b', length: 2 }):",
  Array.from({ 0: "a", 1: "b", length: 2 }));
console.log("Array.from([1, 2, 3], x => x * 2):",
  Array.from([1, 2, 3], x => x * 2));
console.log("Array.isArray([1, 2]):", Array.isArray([1, 2]));
console.log("Array.isArray('123'): ", Array.isArray("123"));

// Basic properties and access
// length contains the number of elements.
// [] gets or sets an element using its index.
// at(): gets an element; a negative index starts from the end.
// includes(): checks whether a value exists.
// indexOf(): returns the first matching index or -1.
// lastIndexOf(): returns the last matching index or -1.
console.log("\n--- Properties and access methods ---");
const basic = ["A", "B", "C", "D"];
console.log("Original:", basic);
console.log("length:", basic.length);
console.log("basic[0]:", basic[0]);
console.log("at(1):", basic.at(1));
console.log("at(-1):", basic.at(-1));
console.log("includes('C'):", basic.includes("C"));
console.log("indexOf('C'):", basic.indexOf("C"));
console.log("lastIndexOf('C'):", ["C", "A", "C"].lastIndexOf("C"));

// Mutating methods
// push(): adds one or more elements to the end.
// pop(): removes and returns the last element.
// unshift(): adds one or more elements at the beginning.
// shift(): removes and returns the first element.
// splice(): removes, replaces, or inserts elements in the original array.
// reverse(): reverses the original array.
// sort(): sorts the original array.
// fill(): replaces a range with a value.
// copyWithin(): copies part of an array to another position in the same array.
console.log("\n--- Mutating methods ---");

const pushExample = [1, 2];
console.log("push(3):", pushExample.push(3), "=>", pushExample);

const popExample = [1, 2, 3];
console.log("pop():", popExample.pop(), "=>", popExample);

const unshiftExample = [2, 3];
console.log("unshift(1):", unshiftExample.unshift(1), "=>", unshiftExample);

const shiftExample = [1, 2, 3];
console.log("shift():", shiftExample.shift(), "=>", shiftExample);

const spliceExample = ["A", "B", "C", "D"];
console.log("splice(1, 2, 'X', 'Y'):",
  spliceExample.splice(1, 2, "X", "Y"), "=>", spliceExample);

const reverseExample = [1, 2, 3];
console.log("reverse():", reverseExample.reverse());

const sortExample = [10, 2, 30, 4];
console.log("sort((a, b) => a - b):",
  sortExample.sort((a, b) => a - b));

const fillExample = [1, 2, 3, 4];
console.log("fill(0, 1, 3):", fillExample.fill(0, 1, 3));

const copyWithinExample = ["A", "B", "C", "D"];
console.log("copyWithin(1, 2, 4):", copyWithinExample.copyWithin(1, 2, 4));

// Non-mutating copy methods
// concat(): combines arrays or values into a new array.
// slice(): creates a copy of a range of elements.
// join(): creates a string separated by the supplied delimiter.
// toString(): creates a comma-separated string.
console.log("\n--- Non-mutating copy methods ---");

const concatExample = [1, 2];
console.log("concat([3, 4], 5):", concatExample.concat([3, 4], 5));
console.log("concat() did not change original:", concatExample);

console.log("slice(1, 3):", [1, 2, 3, 4].slice(1, 3));
console.log("slice(-2):", [1, 2, 3, 4].slice(-2));

const joined = [2026, 12, 6];
console.log("join('-'):", joined.join("-"));
console.log("toString():", joined.toString());

// Iteration methods
// forEach(): executes a function once for every element.
// map(): creates a new array by transforming each element.
// filter(): creates a new array containing elements that pass a condition.
// reduce(): combines elements into one value from left to right.
// reduceRight(): combines elements into one value from right to left.
console.log("\n--- Iteration methods ---");

const numbers = [1, 2, 3, 4, 5];

console.log("forEach:");
numbers.forEach((value, index) => console.log(`  index ${index}: ${value}`));

console.log("map(x => x * 10):", numbers.map(x => x * 10));
console.log("filter(x => x % 2 === 0):", numbers.filter(x => x % 2 === 0));
console.log("reduce((sum, x) => sum + x, 0):",
  numbers.reduce((sum, x) => sum + x, 0));
console.log("reduceRight((text, x) => text + x, ''):",
  [1, 2, 3].reduceRight((text, x) => text + x, ""));

// find(): returns the first element that passes a condition.
// findIndex(): returns the index of the first matching element.
// findLast(): returns the last element that passes a condition.
// findLastIndex(): returns the index of the last matching element.
// every(): checks whether every element passes a condition.
// some(): checks whether at least one element passes a condition.
console.log("find(x => x > 3):", numbers.find(x => x > 3));
console.log("findIndex(x => x > 3):", numbers.findIndex(x => x > 3));
console.log("findLast(x => x > 3):", numbers.findLast?.(x => x > 3));
console.log("findLastIndex(x => x > 3):", numbers.findLastIndex?.(x => x > 3));
console.log("every(x => x > 0):", numbers.every(x => x > 0));
console.log("some(x => x > 4):", numbers.some(x => x > 4));

// Modern non-mutating methods
// toSorted(): creates a sorted copy without changing the original.
// toReversed(): creates a reversed copy without changing the original.
// toSpliced(): creates a copy after removing or inserting elements.
// with(): creates a copy with one position replaced.
console.log("\n--- Modern non-mutating methods ---");

const modern = [3, 1, 2];
console.log("toSorted((a, b) => a - b):",
  modern.toSorted?.((a, b) => a - b));
console.log("toSorted() did not change original:", modern);
console.log("toReversed():", modern.toReversed?.());
console.log("toReversed() did not change original:", modern);
console.log("toSpliced(1, 1, 9):", modern.toSpliced?.(1, 1, 9));
console.log("toSpliced() did not change original:", modern);
console.log("with(1, 8):", modern.with?.(1, 8));
console.log("with() did not change original:", modern);

// Nested arrays
// flat(): removes nested array levels up to the specified depth.
// flatMap(): maps every element and then flattens the result by one level.
console.log("\n--- Nested-array methods ---");

console.log("flat():", [1, [2, 3], [4, [5]]].flat());
console.log("flat(2):", [1, [2, 3], [4, [5]]].flat(2));
console.log("flatMap(x => [x, x * 2]):",
  [1, 2, 3].flatMap(x => [x, x * 2]));

// Iterator methods
// keys(): creates an iterator containing array indexes.
// values(): creates an iterator containing array values.
// entries(): creates an iterator containing [index, value] pairs.
console.log("\n--- Iterator methods ---");

const iteratorArray = ["A", "B", "C"];
console.log("keys():", [...iteratorArray.keys()]);
console.log("values():", [...iteratorArray.values()]);
console.log("entries():", [...iteratorArray.entries()]);

// Object grouping methods
// Object.groupBy(): groups elements into an object using a key.
// Map.groupBy(): groups elements into a Map using a key.
console.log("\n--- Object grouping methods (modern browsers and Node.js) ---");

const groupItems = [
  { name: "JavaScript", type: "language" },
  { name: "Playwright", type: "tool" },
  { name: "Python", type: "language" }
];

if (Object.groupBy) {
  console.log("Object.groupBy():",
    Object.groupBy(groupItems, item => item.type));
}

if (Map.groupBy) {
  console.log("Map.groupBy():",
    [...Map.groupBy(groupItems, item => item.type)]);
}
