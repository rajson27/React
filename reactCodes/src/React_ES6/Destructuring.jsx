const vehicles = ['mustang', 'f-150', 'expedition'];

const car = vehicles[0];
const truck = vehicles[1];
const suv = vehicles[2];

document.getElementById('demo').innerHTML = truck;

// --------------------------------------------------------------------------------------------------------

// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   age: 50
// };

// let {lastName, age, firstName} = person;

// --------------------------------------------------------------------------------------------------------

// import { createRoot } from 'react-dom/client'

// function Greeting({ name, age }) {
//   return <h1>Hello, {name}! You are {age} years old.</h1>;
// }
  
// createRoot(document.getElementById('root')).render(
//   <Greeting name="John" age={25} />
// );