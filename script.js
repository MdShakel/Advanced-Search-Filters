//  Data Array
const properties = [
  {
    id: 1,
    title: "Downtown Studio",
    category: "Apartment",
    price: 250000,
    location: "New York",
    beds: 1,
    baths: 1,
    img: "https://tse1.mm.bing.net/th/id/OIP.KftmPgsPlsojuk0ORvipKQHaE6?pid=Api&P=0&h=180",
  },
  {
    id: 2,
    title: "Oceanview Villa",
    category: "Villa",
    price: 850000,
    location: "Miami",
    beds: 4,
    baths: 3,
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80",
  },
  {
    id: 3,
    title: "Suburban Family Home",
    category: "House",
    price: 450000,
    location: "Los Angeles",
    beds: 3,
    baths: 2,
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80",
  },
  {
    id: 4,
    title: "Luxury Penthouse",
    category: "Apartment",
    price: 950000,
    location: "New York",
    beds: 3,
    baths: 3,
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=80",
  },
  {
    id: 5,
    title: "Hollywood Hills Mansion",
    category: "Villa",
    price: 1000000,
    location: "Los Angeles",
    beds: 5,
    baths: 4,
    img: "https://tse1.mm.bing.net/th/id/OIP.owzL4IDl94KZK5dhu4REkQHaEK?pid=Api&P=0&h=180",
  },
  {
    id: 6,
    title: "Cozy Beach House",
    category: "House",
    price: 350000,
    location: "Miami",
    beds: 2,
    baths: 1,
    img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=500&q=80",
  },
];

// DOM Elements
const resultsGrid = document.getElementById("resultsGrid");
const resultCount = document.getElementById("resultCount");
const locationFilter = document.getElementById("locationFilter");
const priceFilter = document.getElementById("priceFilter");
const priceLabel = document.getElementById("priceLabel");
const categoryFilters = document.querySelectorAll(".category-filter");
const resetButton = document.getElementById("resetFilters");

// Helper Function: Format Currency
const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);

//Render Function
function renderProperties(data) {
  // Clear current grid
  resultsGrid.innerHTML = "";

  // Update count
  resultCount.innerText = `${data.length} Properties Found`;

  if (data.length === 0) {
    resultsGrid.innerHTML = `<div class="col-12 text-center py-5 text-muted"><h5 class="fw-bold">No properties match your filters.</h5><p>Try expanding your search criteria.</p></div>`;
    return;
  }

  // Generate HTML for each property
  data.forEach((prop) => {
    const col = document.createElement("div");
    col.className = "col fade-in-item";
    col.innerHTML = `
            <div class="card property-card shadow-sm h-100">
                <img src="${prop.img}" class="card-img-top object-fit-cover" alt="${prop.title}" style="height: 200px;">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <span class="badge bg-teal">${prop.category}</span>
                        <span class="fw-bold text-green fs-5">${formatPrice(prop.price)}</span>
                    </div>
                    <h5 class="card-title fw-bold text-dark mb-1">${prop.title}</h5>
                    <p class="text-muted small mb-3">📍 ${prop.location}</p>
                    <div class="d-flex border-top pt-3 text-muted small">
                        <div class="me-3">🛏️ ${prop.beds} Beds</div>
                        <div>🚿 ${prop.baths} Baths</div>
                    </div>
                </div>
            </div>
        `;
    resultsGrid.appendChild(col);
  });
}

//  Logic & Filtering Function
function filterItems() {
  // 1. Get current values from all inputs
  const selectedLocation = locationFilter.value;
  const maxPrice = parseInt(priceFilter.value);

  // Get array of checked category values
  const selectedCategories = Array.from(categoryFilters)
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.value);

  // Update the UI Price Label immediately
  priceLabel.innerText = formatPrice(maxPrice);

  // Update the slider background to visually represent the selected price
  const fillPercentage = ((maxPrice - priceFilter.min) / (priceFilter.max - priceFilter.min)) * 100;
    priceFilter.style.background = `linear-gradient(to right, var(--bright-green) ${fillPercentage}%, #e9ecef ${fillPercentage}%)`;

  // 2. Filter the master array
  const filteredData = properties.filter((prop) => {
    // Check Location
    const matchLocation =
      selectedLocation === "All" || prop.location === selectedLocation;
    // Check Price
    const matchPrice = prop.price <= maxPrice;
    // Check Category (If array is empty, it means no checkboxes are selected, so show all)
    const matchCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(prop.category);

    return matchLocation && matchPrice && matchCategory;
  });

  // 3. Re-render with new data
  renderProperties(filteredData);
}

// Event Listeners (Trigger filtering when inputs change)
locationFilter.addEventListener("change", filterItems);
priceFilter.addEventListener("input", filterItems); // 'input' fires while dragging the slider
categoryFilters.forEach((cb) => cb.addEventListener("change", filterItems));

// Reset Button Logic
resetButton.addEventListener("click", () => {
  locationFilter.value = "All";
  priceFilter.value = 1000000;
  categoryFilters.forEach((cb) => (cb.checked = false));
  filterItems(); // Run filter again to reset UI
});

// Initial Render on Page Load
filterItems();
