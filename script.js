

const overlay = document.querySelector(".overlay");
const searchBox = document.querySelector(".searchBox");
const searchBtn = document.querySelector(".searchBtn");
const recipesContainer = document.querySelector(".recipes-container");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const recipeCloseBtn = document.querySelector(".recipe-close-Btn");
const recipeDetails = document.querySelector(".recipe-details");

// Fetch recipes from API
const fetchRecipes = async (query) => {
  if (!query || query.trim() === "") {
    recipesContainer.innerHTML = "<h2>Please enter a search term.</h2>";
    return;
  }

  recipesContainer.innerHTML = "<h2>Fetching recipes...</h2>";

  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    
    if (!response.ok) throw new Error("Network response was not ok");
    
    const data = await response.json();

    recipesContainer.innerHTML = "";

    if (!data.meals) {
      recipesContainer.innerHTML = "<h2>No recipes found. Try another search!</h2>";
      return;
    }

    data.meals.forEach((meal) => {
      const recipeDiv = document.createElement("div");
      recipeDiv.classList.add("recipe");
      recipeDiv.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <div class="recipe-content">
          <h3>${meal.strMeal}</h3>
          <p>${meal.strArea} Dish</p>
          <p>Belongs to <span>${meal.strCategory}</span> Category</p>
          <button class="view-recipe">View Recipe</button>
        </div>
      `;

      recipeDiv.querySelector(".view-recipe").addEventListener("click", () => {
        openRecipePopup(meal);
      });

      recipesContainer.appendChild(recipeDiv);
    });
  } catch (error) {
    recipesContainer.innerHTML = "<h2>Failed to fetch recipes. Please try again later.</h2>";
    console.error("Error fetching recipes:", error);
  }
};

// Open recipe popup
const openRecipePopup = (meal) => {
  recipeDetailsContent.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <p><strong>Category:</strong> ${meal.strCategory}</p>
    <p><strong>Area:</strong> ${meal.strArea}</p>
    <h3>Instructions:</h3>
    <p>${meal.strInstructions}</p>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
  `;
  recipeDetails.style.display = "block";
  overlay.style.display = "block";
  document.body.style.overflow = "hidden"; // Prevent page scrolling
};

// Close popup
const closeRecipePopup = () => {
  recipeDetails.style.display = "none";
  overlay.style.display = "none";
  document.body.style.overflow = "auto"; // Re-enable scrolling
};

// Event listeners
searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const searchInput = searchBox.value.trim();
  fetchRecipes(searchInput);
});

recipeCloseBtn.addEventListener("click", closeRecipePopup);
overlay.addEventListener("click", closeRecipePopup);

// Optional: Add Enter key functionality
searchBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchBtn.click();
  }
});
