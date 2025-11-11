// Object Destructuring //
const user = {
  id: 123,
  name: {
    firstName: "Muhammad",
    middleName: "Shahrul Islam",
    lastName: "Sayem"
  },
  isMarried: false,
  favoriteColor: "Black"
}

const { favoriteColor: myFavoriteColor, name: { middleName } } = user;
console.log(myFavoriteColor);
console.log(middleName);

// Array Destructuring //
const friends = ["Akib", "Fahim", "Rimon"];
const [A, bestFriend, C] = friends;
const [, , specialFriend] = friends;

console.log(bestFriend);
console.log(specialFriend);