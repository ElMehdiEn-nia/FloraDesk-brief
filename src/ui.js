
export function DisplayPlant(plants) {

    const plantsGrid = document.querySelector("#plants-grid");
    const template = document.querySelector("#plant-card-template");


    plantsGrid.innerHTML = "";

    plants.forEach(element => {


        const article = template.content.firstElementChild.cloneNode(true);


        const name = article.querySelector("[data-name]");
        const image = article.querySelector("[data-image]");
        const stock = article.querySelector("[data-stock-badge]");
        const scientificName = article.querySelector("[data-scientific-name]");
        const category = article.querySelector("[data-category]");
        const quantity = article.querySelector("[data-quantity]");
        const price = article.querySelector("[data-price]");
        const exposure = article.querySelector("[data-exposure]");


        name.textContent = element.name;
        image.src = element.image;
        image.alt = element.name;

        scientificName.textContent = element.scientificName;
        category.textContent = element.category;

        quantity.textContent = `${element.quantity} Unités`;
        price.textContent = `${element.price} DH`;

        exposure.textContent = element.exposition;

        stock.textContent = element.quantity <= 5
            ? "Stock critique"
            : "Stock disponible";


        const editBtn = article.querySelector('[data-action="edit"]');
        const deleteBtn = article.querySelector('[data-action="delete"]');

        editBtn.dataset.id = element.id;
        deleteBtn.dataset.id = element.id;


        plantsGrid.append(article);

    });

}
