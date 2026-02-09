var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
// class UserManager {
//   private users: User[] = [];
//   addUser(user: User) {
//     this.users.push(user);
//   }
//   removeUser(id: number) {
//     let allUsers = [...this.users];
//     let filteredUsers = allUsers.filter((user) => user.id != id);
//     this.users = filteredUsers;
//   }
//   getUser(id: number) {
//     let user = this.users.find((u) => u.id == id);
//     return user;
//   }
//   getAllUsers() {
//     return this.users;
//   }
// }
// type GetUserType = (name?: string) => string;
// const getUser: GetUserType = (name = "Guest") =>
//   `Hello ${name}! How are you doing today?`;
// console.log(getUser("Sourav"));
// console.log(getUser());
function printUserDetails(user) {
    var id = user.id, name = user.name, age = user.age, email = user.email;
    console.log("\n    ID: ".concat(id, "\n    Name: ").concat(name, "\n    Age: ").concat(age, "\n    Email: ").concat(email, "\n    "));
    console.log(__assign({}, user));
}
var firstUser = {
    id: 8876,
    name: "Sourav",
    email: "sourav.goyal@tothenew.com",
    age: 22,
};
printUserDetails(firstUser);
