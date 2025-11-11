// ? --> ternary operator (using for decision making) //
const isPassed = (marks: number) => {
  const result = marks >= 40 ? "Passed" : "failed"
  console.log(result);
}
isPassed(40);

// -------------------------------------------- //

// ?? --> nullishing coalescing operator (only works for null and undefined) //
const userTheme = undefined;

const selectedTheme = userTheme ?? "Light Theme";
console.log(selectedTheme);   // Light Theme

const userTheme2 = "Green Theme";

const selectedTheme2 = userTheme2 ?? "Light Theme";
console.log(selectedTheme2);   // Green Theme

// ----------------------------------------------- //

// ?. --> optional chaining //
const user: {
  address: {
    city: string,
    division: string,
    postalCode?: number
  }
} = {
  address: {
    city: "Dhaka",
    division: "Dhaka"
  }
}

console.log(user?.address?.postalCode);