import { DisplayPlant } from './ui.js';
import { getData, } from '../API/plantsAPI.js';
const plants = await getData()
DisplayPlant(plants)

const form = document.querySelector("#plant-form");
form.addEventListener = ("submit", (e) => {
    let nouvellePlante = {
        id: `plt-${Date.now()}`,
        name: name.value,
        scientificName: scientificName.value,
        category: category.value,
        exposition: exposition.value,
        watering: watering.value,
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value
    }
    e.preventDefault()
})
console.log(Date.now())








