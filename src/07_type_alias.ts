type User = {
  id: number,
  name: {
    firstName: string,
    lastName: string
  },
  gender: "male" | "female",
  contactNumber: string,
  address: {
    area: string,
    city: string
  }
}

const user1: User = {
  id: 10001,
  name: {
    firstName: "Muhammad",
    lastName: "sayem"
  },
  gender: "male",
  contactNumber: "01444444444",
  address: {
    area: "Dhaka Cantonment",
    city: "Dhaka"
  }
}

const user2: User = {
  id: 10002,
  name: {
    firstName: "Sumon",
    lastName: "Ali"
  },
  gender: "male",
  contactNumber: "01999999999",
  address: {
    area: "Mirpur",
    city: "Dhaka"
  }
}

// Function alias //
type AddFunc = (num1: number, num2: number) => number;

const add: AddFunc = (num1, num2) => {
  return num1 + num2;
} 
console.log(add(5, 8));