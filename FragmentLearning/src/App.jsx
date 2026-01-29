

import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/ErrorMessage";
import Item from "./components/Item";
import Container from "./components/Container" ; 
import FoodInput from "./components/FoodInput"

function App() {
  let foodItems = ["Dal", "Green veg.", "Roti", "Salad", "Milk", "Ghee"];

  return (
    <>
    <Container>

      <h1 className="food-heading">Healthy foods</h1>

      {/* Show error message only if list is empty */}
      <ErrorMessage items={foodItems} />

      <FoodInput></FoodInput>

      {/* Render the food list */}
      <FoodItems items={foodItems} />

    </Container>

    <Container>
      <p>The Above list of healthy fooods that are good for your health and well being...</p>
    </Container>
    </>
  );
}

export default App;
