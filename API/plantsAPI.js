
export const getData = async () => {
    try {
        const response = await fetch("http://localhost:3000/plants");

        if (!response.ok) {
            throw new Error("Error fetch data");

        };

        const plantes = await response.json();
        return plantes;
        
    } catch (error) {
        console.log(error)
    }

};


export const resultat = async () => {
    try {
        const nouvellePlante = await fetch("http://localhost:3000/plants", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nouvellePlante)

        });
        if (!nouvellePlante.ok) {
            throw new Error("Error fetch data");
        }
    }
    catch(error){
        console.log(error)
    }
}

