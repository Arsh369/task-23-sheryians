//SECTION 1: Objects and OOPS Thinking (Foundation)

let user = {
  name: "Arsh",
  email: "arsh@me.com",
  login: function(){
    console.log("User logged in")
  }
}


class User {
  constructor(name,email){
    this.name = name;
    this.email = email;
  }
  login(){
    console.log("User logged in");
  }
}
let user1 = new User("Arsh","arsh@me.com");
let user2 = new User("Harry","harry@me.com");
let user3 = new User("Harvin","harvin@me.com");
let user4 = new User("Karan","karan@me.com");
let user5 = new User("Gaganjot","gaganjot@me.com");

let product = {
  name: "Buggati",
  price: 30000000,
  finalPrice: function(){
    return (this.price -= this.price*0.1);
  }
}

//SECTION 2: Classes and Objects

class Car{
  constructor(brand,speed){
    this.brand = brand;
    this.speed = speed;
  }
  drive(){
    return (this.brand+" "+this.speed);
  }
}
let car1 = new Car("BMW",250);
let car2 = new Car("Buggati",280);

//SECTION 3: Constructor and this keyword

class Student{
  constructor(name,rollNo){
    this.name = name;
    this.rollNo = rollNo;
  }
  introduce(){
    return (this.name+" "+this.rollNo);
  }
}
let student1 = new Student("Arsh",21);
let student2 = new Student("Harry",55);

let obj = {
  fun1: function(){
    console.log(this);
  },
  fun2: ()=>{
    console.log(this);
  }
}

//SECTION 4: Constructor Functions and Prototypes

function userr(name){
  this.name = name;
}
let userOne = new userr("arsh");

class Usero{
  constructor(name){
    this.name = name;
    this.login = function(){
      return "user logged in";
    }
  }
}
let usero1 = new Usero("Arsh");
let usero2 = new Usero("Harry");


class Useri{
  constructor(name){
    this.name = name;
  }
  login(){
    return "User logged in";
  }
}
let useri1 = new Useri("Arsh");
let useri2 = new Useri("Harry");


//SECTION 5: call, apply, bind

function userName(name){
  console.log(this.name);
}
let objj = {
  name: "Arsh"
}

let person1 = {
  name: "Arsh",
  greet: function(city){
    console.log(`Hello ${this.name} from ${city}`);
  }
}
let person2 = {
  name: "Harry"
}


// CONSOLE WINDOW

console.log(user);
console.log(user1,user2,user3,user4,user5);
console.log(product);
console.log(car1,car2)
console.log(student1,student2)
console.log(obj.fun1()+" "+obj.fun2());
console.log(userOne);
console.log(usero1.login === usero2.login);
console.log(useri1.login === useri2.login);
userName.call(objj);
userName.apply(objj);
let userNameNew = userName.bind(objj);
userNameNew();
person1.greet.call(person2,"bathinda");