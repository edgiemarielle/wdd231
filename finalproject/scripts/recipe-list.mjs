import { list } from "../data/recipe.mjs"

const listHere = document.querySelector("#recipe");
if (!listHere) { throw new Error("Missing #recipe container."); }

const response = await fetch("data/food.json");
if (!response.ok) throw new Error(`Request failed`);

const { popular: foods } = await response.json();
const photoName = new Map(foods.map(({ name, photo }) => [name, photo]));

const foodSelect = document.querySelector("#food");
if (foodSelect) {
    foodSelect.value = localStorage.getItem("preferred") || "";
    foodSelect.addEventListener("change", () => {
        localStorage.setItem("preferred", foodSelect.value);
    });
}

list.forEach((recipe) => {
    const card = document.createElement("article");
    const title = document.createElement("h2");
    title.textContent = recipe.name;
    card.append(title);

    const photo = photoName.get(recipe.name)
    if (photo) {
        const img = document.createElement("img");
        img.src = photo;
        img.alt = recipe.name;
        img.loading = "lazy";
        img.width = 180;
        img.height = 160;
        card.append(img);
    }


    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "View Recipe";

    const dialog = document.createElement("dialog");
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.textContent = "X";
    closeButton.setAttribute("aria-label", `Close Recipe`);

    const dialogTitle = document.createElement("h2");
    dialogTitle.id = `dialog-title`;
    dialogTitle.textContent = recipe.name;
    dialogTitle.setAttribute("aria-labelledby", dialogTitle.id)

    const category = document.createElement("p");
    category.textContent = `Category: ${recipe.category}`;

    const ingredientsHeading = document.createElement("h3");
    ingredientsHeading.textContent = "Ingredients:";

    const ingredientsList = document.createElement("ul");
    recipe.ingredients.forEach((ingredient) => {
        const item = document.createElement("li");
        item.textContent = ingredient;
        ingredientsList.append(item);
    });

    dialog.append(closeButton, dialogTitle, category, ingredientsHeading, ingredientsList);
    button.addEventListener("click", () => dialog.showModal());
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    card.append(button);
    listHere.append(card, dialog);
});
