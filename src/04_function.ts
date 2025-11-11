// Normal Function //
function addNormal(num1: number, num2: number): number {
  return num1 + num2;
}
console.log(addNormal(2, 5));

// Arrow Function //
const addArrow = (num1:number, num2: number): number => {
  return num1 + num2;
}
console.log(addArrow(7, 9));

// Function inside object (method) //
const user1 = {
  name: "Sayem",
  balance: 0,
  addBalance(value: number): number {
    this.balance += value;
    return this.balance;
  }
}
user1.addBalance(100000);
console.log(user1);

// Callback function (using map)  //
const numbers: number[] = [2, 3, 4, 5];

const sqrArray = numbers.map((element: number): number => {
  return element*element;
});
console.log(sqrArray);