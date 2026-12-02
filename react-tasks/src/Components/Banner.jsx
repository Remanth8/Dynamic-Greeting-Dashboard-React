import "./Banner.css";

function Banner() {
  return (
    <section className="banner" id="home">
      <div className="banner-text">
        <span className="banner-tag">🔥 Free delivery on first order</span>
        <h1>
          Craving something <span>delicious?</span>
        </h1>
        <p>
          Order your favourite pizzas, burgers, biryani and desserts from the
          best restaurants around you and get them at your door in minutes.
        </p>

        <div className="search-box">
          <input type="text" placeholder="Search for dishes or restaurants..." />
          <button>Search</button>
        </div>
      </div>

      <div className="banner-img">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
          alt="Tasty food spread"
        />
      </div>
    </section>
  );
}

export default Banner;
