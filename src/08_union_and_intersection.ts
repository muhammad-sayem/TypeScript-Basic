// Union (|) //
type UserRole = "Admin" | "Moderator" | "User";

const showDashboard = (role: UserRole) => {
  if(role === "Admin"){
    console.log("Admin Dashboard");
  }
  else if(role === "Moderator"){
    console.log("Moderator Dashboard");
  }
  else if(role === "User"){
    console.log("User Dashboard");
  }
  else{
    console.log("Invalid");
  }
}
showDashboard("Admin");
showDashboard("User");

// --------------------------------------------------- //

// Intersection (&) //
type Employee = {
  empId: string,
  name: string,
  contacNo: string
}

type Manager = {
  mngId: string,
  teamSize: number
}

type EmployeeManager = Employee & Manager;

const manager1: EmployeeManager = {
  empId: "emp123",
  name: "Sayem",
  contacNo: "01444444444",
  mngId: "mng123",
  teamSize: 8
}
console.log(manager1);