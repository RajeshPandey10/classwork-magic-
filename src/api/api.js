import axios from "axios";
const backend = "https://jsonplaceholder.typicode.com"

const api = axios.create({
  baseURL:backend,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' },
  
});


export {api}