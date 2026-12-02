import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="nav-logo">
          <span className="logo-icon">🍴</span>
          <span className="logo-text">FullStack<span> Foodie hub</span></span>
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="login-btn">Login</button>
      </div>
    </header>
  );
}

export default Navbar;
