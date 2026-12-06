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
}