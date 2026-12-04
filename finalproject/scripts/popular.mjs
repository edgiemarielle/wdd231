const popular = document.querySelector('#popular');

async function getPopularFood() {
    try {
        const response = await fetch("data/food.json");
        if (!response.ok) {
            throw new Error(`Request failed`);
        }

        const data = await response.json();
        displayPopularFood(data.popular);
    } catch (error) {
        console.error(error);
    }
}

function displayPopularFood(food) {
    if (!food.length) {
        return;
    }

    const displayFood = [...food];
    for (let index = displayFood.length - 1; index > 0; index--){
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [displayFood[index], displayFood[randomIndex]] = [
            displayFood[randomIndex], displayFood[index]
        ];
        
    }

    displayFood.slice(0, 4).forEach((randomFood) => {
        const card = document.createElement('article');
        const name = document.createElement('h2');
        const photo = document.createElement('img');
        const desc = document.createElement('p');
    
        name.textContent = randomFood.name;
        photo.setAttribute('src', randomFood.photo);
        photo.setAttribute('alt', `Company Photo of ${randomFood.name}`);
        photo.setAttribute('loading', 'lazy');
        photo.setAttribute('width', '200');
        photo.setAttribute('height', '180');
        desc.textContent = randomFood.description;
    
        card.append(name, photo, desc);
        popular.append(card);
    });

}

getPopularFood();