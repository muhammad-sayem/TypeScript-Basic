// nullable type //
const getUser = (name: string | null) => {
  if (name) {
    console.log(`From Database: ${name}`);  // From Database: Sayem
  }
  else {
    console.log("From Database: All");   // From Database: ALL
  }
}
getUser("Sayem");
getUser(null)

// ----------------------------------- //

// unknown type //
const discountCalculator = (input: unknown) => {
  if (typeof input === "number") {
    const discountedPrice = input * 0.1;
    console.log(discountedPrice);
  }
  else if (typeof input === "string") {
    const [discountedPrice, a] = input.split(" ");
    console.log(Number(discountedPrice)*0.1);
  }
  else{
    console.log("Wrong input");
  }
}

discountCalculator(200);
discountCalculator("200 TK");
discountCalculator(null);

// --------------------------------------- //

// never //
const throwError = (msg: string): never => { // Here the function will never return anything //
  throw new Error(msg)
};

throwError("Error happened......");
