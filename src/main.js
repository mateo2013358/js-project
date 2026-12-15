import "./js/axios.js"
import "./js/categories.js"
import { globalAPI } from "./js/axios.js"
let test=new globalAPI()
test.getEvents().then(Response=>console.log(Response))
