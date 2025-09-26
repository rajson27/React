createRoot(document.getElementById('root')).render(
  <Car brand="Ford" />
);

// ---------------------------------------------------------------------------

// function Car(props) {
//   return (
//     <h2>I am a {props.brand}!</h2>
//   );
// }

// ----------------------------------------------------------------------------

// function Car(myobj) {
//   return (
//     <h2>I am a {myobj.brand}!</h2>
//   );
// }

// ----------------------------------------------------------------------------

// function Car(props) {
//   return (
//     <>
//       <h2>My {props.carinfo.name} {props.carinfo.model}!</h2>
//       <p>It is {props.carinfo.color} and it is from {props.carinfo.year}!</p>
//     </>
//   );
// }

// const carInfo = {
//   name: "Ford",
//   model: "Mustang",
//   color: "red",
//   year: 1969
// };

// createRoot(document.getElementById('root')).render(
//   <Car carinfo={carInfo} />
// );