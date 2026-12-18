import { globalAPI } from "./axios";
import { markupGaleryCard } from "./renderGalery";

let allCategoriesEl=document.querySelector(".btn-all-categories")
let categoriesEl=document.querySelector(".categories-list")
let buttonCategoriesEl=document.querySelector(".btn-categories-item")
let galeryListEL=document.querySelector(".gallery-list")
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
let renderCategories= async event=>{
    let response =await API.getCategories()
    let markup=response.map(el=>{
        return  `<li>
        <button class="btn-categories-item" type="button" data-categories-id="${el._id}">${el.name}</button>
        </li>`
    })
    .join("")
    categoriesEl.innerHTML=markup
}
renderCategories()


export let renderAllRecept=async event=>{
    let response=await API.getRecipes()
    galeryListEL.innerHTML=markupGaleryCard(response.results)
}
renderAllRecept()