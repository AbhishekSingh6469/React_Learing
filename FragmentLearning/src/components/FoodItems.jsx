
// function FoodItems({ items }) {
//   return (
//     <ul className="list-group">
//       {items.map((item, index) => (
//         <li key={index} className="list-group-item">
//           {item}
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default FoodItems;
function FoodItems({ items = [] }) {
  return (
    <ul className="list-group">
      {items.map((item, index) => (
        <li key={index} className="list-group-item">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default FoodItems;
