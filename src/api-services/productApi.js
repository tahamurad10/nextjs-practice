import axios from "axios";

// Saare products mangwane ka function
let getProducts = () => {
  return axios
    .get("https://dummyjson.com/products")
    .then((res) => res.data.products);
};

// Kisi aik specific product ki detail (ID ke zariye) mangwane ka function
let getProductDetails = (pid) => {
  return axios
    .get(`https://dummyjson.com/products/${pid}`)
    .then((res) => res.data);
};

export { getProducts, getProductDetails };