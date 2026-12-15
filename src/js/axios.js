import axiosInstance from "axios";
let axios = axiosInstance.create(
    {
        baseURL:"https://tasty-treats-backend.p.goit.global/api",
    }
)
export class globalAPI{
    constructor(perPage){
        this.page=1;
        this.category="";
        this.title="";
        this.time="";
        this.area="";
        this.ingredient="";
        this.perPage=perPage;

    }
    getEvents(){
        console.log(axios.get("/events"))
        return axios.get("/events").then(Response=>Response.data)
    }

    getRecipes(){
        let params=new URLSearchParams({
            limit:this.perPage,
        })
        for(let key of Object.keys(this)){
    if(this[key]!==""){
        params.set(key,this[key])

    }
        }
        return axios.get(`/recipes?${params}`).then(Response=>Response.data)
    }
    getRecipesPopular(){
        return axios.get(`/recipes/popular`).then(Response=>Response.data)

    }
    getRecipesID(id){
        return axios.get(`/recipes${id}`).then(Response=>Response.data)
    }
    getAreas(){
        return axios.get(`/areas`).then(Response=>Response.data)
    }
    getCategories(){
        return axios.get(`/categories`).then(Response=>Response.data)
    }
    getIngredients(){
         return axios.get(`/ingredients`).then(Response=>Response.data)
    }
    addRaiting(id,raitingData){
        return axios.patch(`/recipes/${id}/rating`,raitingData)
    }
    createOrder(data){
        return axios.post(`/order/add`,data).then(Response=>Response.data)
    }
}