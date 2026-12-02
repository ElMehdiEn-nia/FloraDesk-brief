import { DisplayPlant } from './ui.js';
import { ajouterPlante, getData, } from '../API/plantsAPI.js';
const plants = await getData()
DisplayPlant(plants)
const form = document.querySelector("#plant-form");

const name = document.querySelector('[name="name"]');
const scientificName = document.querySelector('[name="scientificName"]');
const category = document.querySelector('[name="category"]');
const exposition = document.querySelector('[name="exposition"]');
const watering = document.querySelector('[name="watering"]');
const quantity = document.querySelector('[name="quantity"]');
const price = document.querySelector('[name="price"]');
const image = document.querySelector('[name="image"]');


form.addEventListener("submit", async (e) => {

    e.preventDefault();

    let nouvelle = {
        id: `plt-${Date.now()}`,
        name: name.value,
        scientificName: scientificName.value,
        category: category.value,
        exposition: exposition.value,
        watering: watering.value,
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value
    };

    const resultat = await ajouterPlante(nouvelle);

    if (resultat) {
        console.log("Plante ajoutée :", resultat);
        form.reset();
    }

});
const modifier = document.querySelector("#modifier");

modifier.addEventListener("click", () => {

    const plante = plants.find(p => p.id === idPlante);

    if (!plante) return;

    name.value = plante.name;
    id.value = plante.id;
    scientificName.value = plante.scientificName;
    category.value = plante.category;
    exposition.value = plante.exposition;
    watering.value = plante.watering;
    quantity.value = plante.quantity;
    price.value = plante.price;
    image.value = plante.image;

}); 