// Servicio de peticiones a la API 

// constante url de la api 
const API_URL = 'http://localhost:3001/products';

// GET ALL 

export const getAllProducts = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    return data;
}

// GET BY ID
export const getProductById = async (id: number) => {
    const response = await fetch(`${API_URL}/${id}`);
    const data = await response.json();
    return data;
}