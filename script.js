// Select elements
const form = document.getElementById("recipe-form");
const recipeList = document.getElementById("recipe-list");
const search = document.getElementById("search");

const modal = document.getElementById("recipe-modal");
const modalName = document.getElementById("modal-name");
const modalIngredients = document.getElementById("modal-ingredients");
const modalSteps = document.getElementById("modal-steps");
const modalImage = document.getElementById("modal-image");
const closeBtn = document.querySelector(".close");

// Load from localStorage
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

// Add Recipe
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const ingredients = document.getElementById("ingredients").value.trim();
  const steps = document.getElementById("steps").value.trim();
  const imageFile = document.getElementById("image").files[0];

  if (!name || !ingredients || !steps || !imageFile) {
    alert("Please fill all fields!");
    return;
  }

  // Convert image to Base64
  const reader = new FileReader();
  reader.onload = () => {
    const recipe = {
      id: Date.now(),
      name,
      ingredients,
      steps,
      image: reader.result
    };
    recipes.push(recipe);
    localStorage.setItem("recipes", JSON.stringify(recipes));
    displayRecipes();
    form.reset();
  };
  reader.readAsDataURL(imageFile);
});

// Display Recipes
function displayRecipes(filteredRecipes = recipes) {
  recipeList.innerHTML = "";
  filteredRecipes.forEach((recipe) => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <h3>${recipe.name}</h3>
    `;
    card.addEventListener("click", () => openModal(recipe));
    recipeList.appendChild(card);
  });
}
displayRecipes();

// Open Modal
function openModal(recipe) {
  modal.style.display = "block";
  modalName.textContent = recipe.name;
  modalIngredients.textContent = recipe.ingredients;
  modalSteps.textContent = recipe.steps;
  modalImage.src = recipe.image;
}

// Close Modal
closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// Search
search.addEventListener("input", () => {
  const query = search.value.toLowerCase();
  const filtered = recipes.filter(
    (r) =>
      r.name.toLowerCase().includes(query) ||
      r.ingredients.toLowerCase().includes(query)
  );
  displayRecipes(filtered);
});
