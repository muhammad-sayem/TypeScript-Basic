// Spread operator (in array) //
const friends: string[] = ["Asif", "Masud"]
const schoolFriends: string[] = ["Akash", "Abir"];
const collegeFriends: string[] = ["Srayo", "Nasim"];

friends.push(...schoolFriends);
friends.push(...collegeFriends)
console.log(friends);

// Spread (in object) //
const user = {
  name: "Sayem",
  age: 24
}

const otherInfo = {
  favColor: "Black",
  isMarried: false
}

const userInfo = {...user, ...otherInfo}
console.log(userInfo); // { name: 'Sayem', age: 24, favColor: 'Black', isMarried: false }

//  -------------------------------------- //

// Rest Operator //
const sendInvites = (...friends: string[]) => {
  friends.forEach((friend: string) => {
    console.log(`Sending Invite to ${friend}`);
  })
}
sendInvites("Masud", "Habib", "Shafin");