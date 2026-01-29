

import "./Product.css";

function Product({ title, price , feature }) {
  // const list = feature.map((fea) => <li>{feature}</li>);
  let  isDiscount = price >  15000 ? "5%" : "" ; 
  let styles ={backgroundColor : price > 20000 ? "grey" :""} ; 
  return (
    <div className="Product" style={styles}>
      <h3>Title: {title}</h3>
      <h4>Price: {price}</h4>
      <p>feature</p>
      <p>{isDiscount}</p>
    </div>
  );
}

export default Product;
