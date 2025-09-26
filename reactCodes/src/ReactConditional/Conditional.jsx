function Goal(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}

createRoot(document.getElementById('root')).render(
  <Goal isGoal={false} />
);

// --------------------------------------------------------------------------


// function Car(props) {
//   return (
//     <>
//       {props.brand && <h1>My car is a {props.brand}!</h1>}
//     </>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <Car brand="Ford" />
// );

// -------------------------------------------------------------------------

// function Goal(props) {
//   const isGoal = props.isGoal;
//   return (
//     <>
//       { isGoal ? <MadeGoal/> : <MissedGoal/> }
//     </>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <Goal isGoal={false} />
// );

