export async function chargerMeteo(ville) {
    const villeNettoyee = ville?.trim();
    if (!villeNettoyee) {
        throw new Error("Nom de ville invalide");
    }

    const urlVille = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(villeNettoyee)}&count=1&language=fr`;
    const reponseVille = await fetch(urlVille);
    if (!reponseVille.ok) {
        throw new Error("Erreur réseau lors de la recherche de la ville");
    }

    const dataVille = await reponseVille.json();
    if (!dataVille.results || dataVille.results.length === 0) {
        throw new Error("Ville introuvable");
    }

    const { latitude, longitude, name } = dataVille.results[0];

    const urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;
    const reponseMeteo = await fetch(urlMeteo);
    if (!reponseMeteo.ok) {
        throw new Error("Erreur réseau lors du chargement de la météo");
    }

    const dataMeteo = await reponseMeteo.json();
    if (!dataMeteo.current) {
        throw new Error("Données météo indisponibles");
    }

    return {
        ville: name,
        temperature: dataMeteo.current.temperature_2m,
        vent: dataMeteo.current.wind_speed_10m,
        pluie: dataMeteo.current.precipitation
    };
}