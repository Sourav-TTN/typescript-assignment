interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

class UserManager {
  private users: User[] = [];

  addUser(user: User) {
    this.users.push(user);
  }

  removeUser(id: number) {
    let allUsers = [...this.users];

    let filteredUsers = allUsers.filter((user) => user.id != id);

    this.users = filteredUsers;
  }

  getUser(id: number) {
    let user = this.users.find((u) => u.id == id);
    return user;
  }

  getAllUsers() {
    return this.users;
  }
}

// type GetUserType = (name?: string) => string;

// const getUser: GetUserType = (name = "Guest") =>
//   `Hello ${name}! How are you doing today?`;

// console.log(getUser("Sourav"));
// console.log(getUser());

function printUserDetails(user: User) {
  let { id, name, age, email } = user;

  console.log(`
    ID: ${id}
    Name: ${name}
    Age: ${age}
    Email: ${email}
    `);

  console.log({ ...user });
}

const firstUser: User = {
  id: 8876,
  name: "Sourav",
  email: "sourav.goyal@tothenew.com",
  age: 22,
};

// printUserDetails(firstUser);
