import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div className="footer-col">
          <h3>FullStack - Foodie hub</h3>
          <p>
            Fresh food from your favourite restaurants, delivered hot and fast
            to your doorstep.
          </p>
        </div>

        <div className="footer-col">
          <h4>About</h4>
          <a href="#home">Our Story</a>
          <a href="#menu">Menu</a>
          <a href="#offers">Offers</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 Hyderabad, India</p>
          <p>📞 +91 1234567890</p>
          <p>✉️ hello@FullStack.com</p>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-row">
            <a href="#home">Instagram</a>
            <a href="#home">Facebook</a>
            <a href="#home">Twitter</a>
          </div>
        </div>
      </div>

      <p className="copyright">© 2026 Fullstack. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
