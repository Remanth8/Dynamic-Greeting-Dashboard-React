import "./FoodCard.css";

function FoodCard({ name, price, rating, image }) {
  return (
    <div className="food-card">
      <img src={image} alt={name} />
      <div className="food-info">
        <h3>{name}</h3>
        <div className="food-meta">
          <span className="food-price">₹{price}</span>
          <span className="food-rating">⭐ {rating}</span>
        </div>
        <button className="order-btn">Order Now</button>
      </div>
    </div>
  );
}

export default FoodCard;
