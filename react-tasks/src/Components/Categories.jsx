import "./Categories.css";

let categoryList = [
  { id: 1, name: "Pizza", icon: "🍕" },
  { id: 2, name: "Burgers", icon: "🍔" },
  { id: 3, name: "Biryani", icon: "🍛" },
  { id: 4, name: "Desserts", icon: "🍰" },
];

function Categories() {
  return (
    <section className="categories">
      <h2 className="section-title">Browse by Category</h2>
      <p className="section-sub">Pick what you are in the mood for</p>

      <div className="category-grid">
        {categoryList.map((item) => (
          <div className="category-card" key={item.id}>
            <span className="category-icon">{item.icon}</span>
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
