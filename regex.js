

console.log(/abc/g.test("Abcedfabc"));
console.log(/^[7-8]{1}\d{9}$/.test("8999947859"));
console.log(/\s/.test('abcd123'));

const str =" I have 2 apples , 5 oranges and 10 Guvava";
const numbers = str.match(/\d+/g);

console.log(numbers);


