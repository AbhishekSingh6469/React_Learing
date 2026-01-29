


function ErrorMessage({ items }) {
  if (!items || items.length === 0) {
    return <h3>No food items available!</h3>;
  }
  return null;
}

export default ErrorMessage;
