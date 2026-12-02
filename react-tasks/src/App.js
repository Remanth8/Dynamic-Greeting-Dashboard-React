import React from 'react'
import ReactDOM from 'react-dom/client'
import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Categories from "./Components/Categories";
import FoodCard from "./Components/FoodCard";
import Offers from "./Components/Offers";
import Footer from "./Components/Footer";
import "./App.css";

let popularDishes = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: 249,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
  },
  {
    id: 2,
    name: "Double Cheese Burger",
    price: 179,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  },
  {
    id: 3,
    name: "Hyderabadi Chicken Biryani",
    price: 299,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80",
  },
  {
    id: 4,
    name: "Chocolate Glazed Donuts",
    price: 129,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
  },
];

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      <Categories />

      <section className="popular" id="menu">
        <h2 className="section-title">Popular Near You</h2>
        <p className="section-sub">Hot, fresh and loved by our customers</p>
        <div className="popular-grid">
          {popularDishes.map((dish) => (
            <FoodCard key={dish.id} {...dish} />
          ))}
        </div>
      </section>

      <Offers />
      <Footer />
    </div>
  );
}

export default App;


