// Array //
const bazarList: string[] = ['Eggs', "Sugar", "Milk"];
bazarList.push("Vegetables");
console.log(bazarList);

const mixedArray: (string | number)[] = ["Milk", 2, "Sugar", 1, "Eggs", 12];
console.log(mixedArray);

// Tuples //
const nameAndId: [string, number] = ["Sayem", 187];
const coordinate: [number, number] = [20, 30];
const couple: [string, string] = ["Husband", "Wife"];
const info: [string, number, boolean] = ["Asif", 186, true];

console.log(nameAndId);
console.log(info);

// Objects //
const user: {
  firstName: string;
  middleName?: string;    // optional type //
  lastName: string;
  isMarried: boolean;
  organization: "BUBT";  // here value => type (this is called "literal type" that means this value can't be changed)
  readonly address: string;   // not changeable //
} = {
  firstName: "Muhammad",
  // middleName: "Shahrul Islam",
  lastName: "Sayem",
  isMarried: false,
  organization: "BUBT",
  address: "Bangladesh"
}

console.log(user);