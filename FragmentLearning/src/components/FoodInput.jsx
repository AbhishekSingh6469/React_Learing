import styles from "./FoodInput.module.css"

const FoodItem = () => {
  const handleOnChange = (event) => {
    alert(event.target.value);
  }
}

const FoodInput  = () => {
return <input type="text" placeholder="enter food Item here" className={styles.foodInput}
onchange={(event) => alert(event.target.value)}
/>;
};

export default FoodInput ; 