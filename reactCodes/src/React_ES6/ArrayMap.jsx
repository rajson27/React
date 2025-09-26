const users = [
  { id: 1, name: 'John', age: 30 },
  { id: 2, name: 'Jane', age: 25 },
  { id: 3, name: 'Bob', age: 35 }
];

function UserList() {
  return (
    <ul>
      {users.map(user => 
        <li key={user.id}>
          {user.name} is {user.age} years old
        </li>
      )}
    </ul>
  );
}

// -------------------------------------------------------------------------------------------------

// const fruitlist = ['apple', 'banana', 'cherry'];

// function App() {
//   return (
//     <ul>
//       {fruitlist.map((fruit, index, array) => {
//         return (
//           <li key={fruit}>
//             Number: {fruit}, Index: {index}, Array: {array}
//           </li>
//         );
//       })}
//     </ul>
//   );
// }