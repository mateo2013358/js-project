export function markupGaleryCard(arr){
    if(!Array.isArray(arr)){
        return""
    }
    let markup=arr.map(cartElement=>{
        let raitingStar=""
        for(let i=1;i<=5;i++)
        {
            let isActiveStar = i<= cartElement.rating 
            let starClass= isActiveStar?"svg-star-gallery-active":"svg-star-gallery-noActive"
            raitingStar+=`<svg class="${starClass}"> 
            <use href="../img/icon.svg#icon-star"> </use>
            </svg>`

        }
return`<li class="gallery-item" data-categor="${cartElement.category}" id="${cartElement._id}">
<label class="label" >
           <input type="checkbox" name="favorite" class="checkbox-favorite" data-id="${cartElement._id}">
          <svg class='gallery-icon-checkbox  '>
            <use href="../img/icon.svg#icon-heart" class="icon-svg-heart"> </use>
          </svg>
        </label>
        <img
          class="gallery-image"
          loading="lazy"
          style="
            background:
              linear-gradient(1deg, rgba(5, 5, 5, 0.47) 4.82%, rgba(5, 5, 5, 0.00) 108.72%),
              url(${cartElement.thumb});
            background-position: -36.5px 0px;
            background-size: 129.2% 112.544%;
            background-repeat: no-repeat;
            clip-path: inset(1px 1px 1px 2px);
          "
        />
        <div class="gallery-wrap-descr-reciept-card">
          <h2 class="gallery-card-title">${cartElement.title}</h2>
          <h3 class="gallery-card-subtitle">${cartElement.description}</h3>
          <form class="gallery-form-rating">
           <label class="gallery-average-rating">${cartElement.rating.toFixed(1)}</label>
            <div class="rate">
              ${raitingStar}
            </div>
            <button type="button" class="gallery-btn" id="${cartElement._id}">See recipe</button>
          </form>
        </div>
</li>`
    }).join("")

    return markup

}
