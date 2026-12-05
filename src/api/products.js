import axios from "axios"

const api = axios.create({ baseURL: "https://dummyjson.com" })

export const fetchGroceries = async () =>
  (await api.get("/products/category/groceries")).data.products
