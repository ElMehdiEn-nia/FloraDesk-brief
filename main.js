
import { DisplayPlant } from "./ui.js";

import {ajouterPlante,getData,supprimation,modifierPlante} from "../API/plantsAPI.js";


const plantsGrid = document.querySelector("#plants-grid");


const modal = document.querySelector("#plant-modal");
const form = document.querySelector("#plant-form");
const recherche = document.querySelector("#search");
const plant = document.querySelector("#plant-card-template");
const filter = document.querySelector("#category-filter");


const modalTitle = form.querySelector("#modal-title");
const submitBtn = form.querySelector("#submit-btn");

const idInput = form.querySelector('[name="id"]');
const name = form.querySelector('[name="name"]');
const scientificName = form.querySelector('[name="scientificName"]');
const category = form.querySelector('[name="category"]');
const exposition = form.querySelector('[name="exposition"]');
const watering = form.querySelector('[name="watering"]');
const quantity = form.querySelector('[name="quantity"]');
const price = form.querySelector('[name="price"]');
const image = form.querySelector('[name="image"]');


let plants = [];

async function afficherPlantes() {

    try {

         plants = await getData();

        DisplayPlant(plants);

    } catch (error) {

        console.error("Erreur :", error);

    }

}

await afficherPlantes();



let mode = "add";

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const plante = {

        name: name.value,
        scientificName: scientificName.value,
        category: category.value,
        exposition: exposition.value,
        watering: watering.value,
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value

    };

    try {

        if (mode === "add") {

            plante.id = `plt-${Date.now()}`;

            await ajouterPlante(plante);

            console.log("Plante ajoutée !");

        } else {

            plante.id = idInput.value;

            
            await modifierPlante(plante, plante.id);

            console.log("Plante modifiée !");

        }

        form.reset();
        modal.close();

        
        await afficherPlantes();

        
        mode = "add";

    } catch (error) {

        console.error("Erreur :", error);

    }

});


console.log("idInput:", idInput);
console.log("name:", name);
console.log("scientificName:", scientificName);
console.log("category:", category);
console.log("exposition:", exposition);
console.log("watering:", watering);
console.log("quantity:", quantity);
console.log("price:", price);
console.log("image:", image);


function ouvrirModification(plante) {

    
    mode = "edit";

    idInput.value = plante.id;
    name.value = plante.name;
    scientificName.value = plante.scientificName;
    category.value = plante.category;
    exposition.value = plante.exposition;
    watering.value = plante.watering;
    quantity.value = plante.quantity;
    price.value = plante.price;
    image.value = plante.image;

    modalTitle.textContent = "Modifier une plante";

    
    submitBtn.textContent = "Enregistrer les modifications";

    modal.showModal();
}




plantsGrid.addEventListener("click", async (e) => {

    const button = e.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;


    try {

        const plants = await getData();

        const plante = plants.find(p => String(p.id) === String(id));

        if (!plante) return;


        if (button.dataset.action === "edit") {

            ouvrirModification(plante);

        }


        if (button.dataset.action === "delete") {

            if (!confirm("Voulez-vous supprimer cette plante ?")) {
                return;
            }

            await supprimation(id);

            console.log("Plante supprimée :", id);

            await afficherPlantes();

        }

    } catch (error) {

        console.error("Erreur :", error);

    }

});



export function ouvrirAjout() {

    mode = "add";

    form.reset();

    idInput.value = "";

    modalTitle.textContent = "Ajouter une plante";

    submitBtn.textContent = "+ Ajouter la plante";

    modal.showModal();
}

document.querySelector("#open-add-modal").addEventListener("click", ouvrirAjout);


recherche.addEventListener("input",() => {
    const search = recherche.value.trim().toLowerCase()

    const result = plants.filter(plant => plant.name?.toLowerCase().includes(search))

    DisplayPlant(result)
})

filter.addEventListener("change", () => {

    const category = filter.value.toLowerCase();

    const result = category === "all"
        ? plants
        : plants.filter(plant =>
            plant.category.toLowerCase() === category);

    DisplayPlant(result);
});