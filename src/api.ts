import axios from "axios";

const development =
  !process.env.NODE_ENV || process.env.NODE_ENV === "development";

// this is dummay URL can be replaced with actuval once it's avaiable
let baseURL = "https://localhost:7128/api";
if (!development)
  baseURL = "https://basicemployeedirectorywebapi.azurewebsites.net/api";

export default axios.create({
  baseURL,
});
