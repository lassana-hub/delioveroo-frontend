const Basket = ({ basket, quantities, setQuantities }) => {
  const increaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0),
    }));
  };
  return (
    <aside className="basket">
      {basket.map((item) => (
        <div key={item.id}>
          {/* Compteur */}
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <button onClick={() => decreaseQty(item.id)}>-</button>

            <span>{quantities[item.id] || 0}</span>

            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>
          <h4>{item.title}</h4>
          <p>{item.price} €</p>
        </div>
      ))}
    </aside>
  );
};

export default Basket;
