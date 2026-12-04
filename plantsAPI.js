const sortSelect = document.querySelector("#sort-filter");
export const getData = async () => {
    try {
        const response = await fetch("http://localhost:3001/plants");

        if (!response.ok) {
            throw new Error("Error fetch data");

        };

        const plantes = await response.json();
        return plantes;

    } catch (error) {
        console.log(error)
    }

};


export const ajouterPlante = async (Plante) => {
    try {
        const response = await fetch("http://localhost:3001/plants", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Plante)
        });

        if (!response.ok) {
            throw new Error("Error adding plant");
        }

        return await response.json();

    } catch (error) {
        console.log(error);
        return null;
    }
};

export const modifierPlante = async (plante, id) => {

    try {

        const response = await fetch(
            `http://localhost:3001/plants/${id}`,
            {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(plante)
            }
        );

        if (!response.ok) {
            throw new Error("Error modifying plant");
        }

        return await response.json();

    } catch (error) {

        console.error(error);
        throw error;

    }

};

export const supprimation = async (id) => {
    try {
        const supprimer = await fetch(`http://localhost:3001/plants/${id}`, {
            method: "DELETE",
        })
        if (!supprimer.ok) {
            throw new Error("Error deliting plant")
        }
    } catch (error) {
        console.log(error)
    }
}
