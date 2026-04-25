export const methodData = {
  Arrays: {
    title: "Array",
    description: "👉 Array Methods",

    map: {
      title: "Array.map()",
      syntax: "array.map((item, index, array) => { ... })",
      parameters: [
        "item – current element",
        "index – current element index",
        "array – original array",
      ],
      example: `const numbers = [1, 2, 3, 4];
const doubled = numbers.map(num => num * 2);
console.log(doubled);
// Output: [2, 4, 6, 8]`,
    },

    filter: {
      title: "Array.filter()",
      syntax: "array.filter((item, index, array) => { ... })",
      parameters: [
        "item – current element",
        "index – current index",
        "array – original array",
      ],
      example: `const numbers = [1, 2, 3, 4, 5];
const even = numbers.filter(num => num % 2 === 0);
console.log(even);
// Output: [2, 4]`,
    },
  },

  Objects: {
    title: "Objects",
    description: "👉 Objects Methods",

    keys: {
      title: "Object.keys()",
      syntax: "Object.keys(object)",
      parameters: ["object"],
      example: `const person = { name: "John", age: 30 };
const keys = Object.keys(person);
console.log(keys);
// Output: ["name", "age"]`,
    },
  },
};
