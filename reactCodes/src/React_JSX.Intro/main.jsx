const myElement = <h1>I Love JSX!</h1>;

createRoot(document.getElementById('root')).render(
  myElement
);

// --------------------------------------------------------------------------------------------------------------

// const myElement = (
//   <ul>
//     <li>Apples</li>
//     <li>Bananas</li>
//     <li>Cherries</li>
//   </ul>
// );

// --------------------------------------------------------------------------------------------------------------

// function Car() {
//   return (
//     <>
//       <h2>My Car</h2>
//       <p>It is a Ford Mustang.</p>
//     </>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <Car />
// )