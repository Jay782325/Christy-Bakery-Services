document.addEventListener("DOMContentLoaded", () => {

  // Sample product data
  const products = [
    { name: "Chocolate cake", price: 3000, category: "cakes", image: "project 1.jpg" },
    { name: "Vanilla cake", price: 1500, category: "cakes", image: "project 2.jpg" },
    { name: "Bubble bread", price: 1200, category: "bread", image: "project 3.jpg" },
    { name: "Chops", price: 1000, category: "pastries", image: "project 4.jpg" },
    { name: "Croissant", price: 1000, category: "pastries", image: "project 5.jpg" },
    { name: "Sponge cake", price: 1000, category: "cakes", image: "project 6.jpg" },
    { name: "Doughnuts", price: 1000, category: "pastries", image: "project 7.jpg" },
    { name: "Cup cake", price: 1000, category: "cakes", image: "project 8.jpg" },
    { name: "Meat pie", price: 1000, category: "pastries", image: "project 9.jpg" },
    { name: "Spring rolls", price: 1000, category: "pastries", image: "project 10.jpg" },
    { name: "Spring rolls", price: 1000, category: "pastries", image: "project 11.jpg" },
    { name: "Cocunut bread", price: 30000, category: "bread", image: "project 12.jpg" },
    { name: "Sardine bread", price: 20000, category: "bread", image: "project 13.jpg" },
    { name: "Sardine rolls bread", price: 1000, category: "bread", image: "project 14.jpg" },
    { name: "Sardine rolls bread", price: 15000, category: "bread", image: "project 15.jpg" },
    { name: "Fish rolls", price: 1000, category: "pastries", image: "project 16.jpg" },
    { name: "Egg rolls", price: 1000, category: "pastries", image: "project 17.jpg" },
    { name: "White bread", price: 20000, category: "bread", image: "project 18.jpg" },
    { name: "Sourdough bread", price: 15000, category: "bread", image: "project 19.jpg" },
    { name: "Sweet (milk) bread", price: 20000, category: "bread", image: "project 20.jpg" },
    { name: "Banana cake", price: 30000, category: "cakes", image: "project 21.jpg" },
    { name: "Red velvet cake", price: 30000, category: "cakes", image: "project 22.jpg" },
    { name: "Chiffon cake", price: 20000, category: "cakes", image: "project 23.jpg" },
    { name: "Strawberry cake", price: 30000, category: "cakes", image: "project 24.jpg" },
    
  ];

  // Display featured products on home page
  if (document.getElementById("featured-products")) {
    let featuredDiv = document.getElementById("featured-products");
    products.slice(0, 6).forEach(p => {
      featuredDiv.innerHTML += `
        <div class="col-md-4 mb-3">
          <div class="card">
            <img src="${p.image}" class="card-img-top" alt="${p.name}">
            <div class="card-body">
              <h5 class="card-title">${p.name}</h5>
              <p class="card-text">₦${p.price}</p>
            </div>
          </div>
        </div>
      `;
    });
  }

  // Display menu items
  if (document.getElementById("menu-items")) {
    let menuDiv = document.getElementById("menu-items");

    const renderMenu = (category = "all") => {
      menuDiv.innerHTML = "";
      products
        .filter(p => category === "all" || p.category === category)
        .forEach(p => {
          menuDiv.innerHTML += `
            <div class="col-md-3 mb-3">
              <div class="card">
                <img src="${p.image}" class="card-img-top" alt="${p.name}">
                <div class="card-body">
                  <h5 class="card-title">${p.name}</h5>
                  <p class="card-text">₦${p.price}</p>
                </div>
              </div>
            </div>
          `;
        });
    };

    renderMenu(); // show all items first

    // Filter buttons
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        renderMenu(btn.dataset.category);
      });
    });
  }

  // Contact form validation
  if (document.getElementById("contactForm")) {
    document.getElementById("contactForm").addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you for contacting us, " + document.getElementById("name").value + "!");
      this.reset();
    });
  }

});