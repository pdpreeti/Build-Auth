import axios from "axios"

let getProducts = () =>{
    return axios.get(`https://dummyjson.com/products`)
    .then((res) => res.data.products)
}
 
export {getProducts}