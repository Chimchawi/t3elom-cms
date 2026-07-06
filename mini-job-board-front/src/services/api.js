const API_URL = "http://localhost:1337/api";

export async function getJobOffers() {
    const response = await fetch(`${API_URL}/job-offers?populate=*`);

    if (!response.ok) {
        throw new Error("Erreur lors du chargement des offres");
    }

    return response.json();
}