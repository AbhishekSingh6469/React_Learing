


import styles from "./Item.module.css"; 

const Item = ({ foodItem }) => {
  return (
    // <li className={styles.kgItem}>
    //   {foodItem}
    //   <button type="button" className="btn btn-success ms-2">
    //     OK
    //   </button>
    // </li>
    <li className={`${styles["kg-item"]} List-group-item`}>
      <span className={styles["kg-span"]}>{foodItem }</span>
      <button className={styles.button}>Buy</button>

     <button
      className={`${styles.button} btn btn-info`}
       onClick={() => console.log("Buy button CLicked")}>
        Buy
     </button>
    </li>
  );
};

export default Item;
