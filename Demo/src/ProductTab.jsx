

import Product from "./Product.jsx";

function ProductTab() {
  let feature = ["hitech" , " strong" , "fast "] ;

  return (
    <>
      <Product title="Laptop" price={50000} feature={feature}/>
      <Product title="Mobile" price={20000} />
      <Product title="Tablet" price={15000} />
    </>
  );
}

export default ProductTab;
