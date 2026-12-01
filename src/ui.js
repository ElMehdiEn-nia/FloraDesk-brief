export function DisplayPlant(params) {
    const plantsGrid = document.querySelector("#plants-grid")
    const template = document.querySelector("#plant-card-template")
    DisplayPlant.innerHTML=""
    params.forEach(element => {
        const article = template.content.firstElementChild.cloneNode(true)
        const image = article.querySelector("img")
        const name = article.querySelector("#name")
        const stock = article.querySelector("#stock")
        const category = article.querySelector("#category")
        const quantity = article.querySelector("#quantity")
        const price = article.querySelector("#price")
   

        name.textContent = element.name
        image.src = element.image
        stock.textContent = element.stock
        category.textContent = element.category
        quantity.textContent = `${element.quantity} Unités`
        price.textContent = `${element.price}DH`
        
       
        plantsGrid.append(article)





    });

}
