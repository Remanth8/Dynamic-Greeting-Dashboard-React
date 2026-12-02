import "./Offers.css";

function Offers() {
  return (
    <section className="offers" id="offers">
      <div className="offer-content">
        <h2>
          Get <span>20% OFF</span> on your first order
        </h2>
        <p>Use code <b>Stack20</b> at checkout. Valid on orders above ₹299.</p>
        <button className="offer-btn">Grab the Deal</button>
      </div>
      <div className="offer-emoji">🍕🍔🍛</div>
    </section>
  );
}

export default Offers;
