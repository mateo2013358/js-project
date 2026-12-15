import { globalAPI } from "./axios";

let allCategoriesEl=document.querySelector(".btn-all-categories")
let cotegoriesEl=document.querySelector("categories-list")
let buttonCategoriesEl=document.querySelector("btn-categories-item")

let API;
if(window.innerWidth<760){
    API=new globalAPI(6)
}
else if(window.innerWidth<1280){
    API=new globalAPI(8)
}
else {
    API= new globalAPI(9)
}