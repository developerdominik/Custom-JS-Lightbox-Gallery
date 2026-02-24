let photosFromApi = "";

fetch("form.php")
        .then(res => res.json())
        .then(res => {
            for(let el of res){
                photosFromApi += '<li class="thumbnail"><img  src="uploads/' + el.name + '" alt="image" /></li>';
                               }
                                                 
            const ul = document.querySelector(".gallery");
            ul.innerHTML = photosFromApi;        
});




//MUTATION OBSERVER:
const targetNode = document.querySelector(".gallery");
const config = { childList: true, subtree: true };

const callback = function(mutationsList, observer) {
    for(let mutation of mutationsList) {
        if (mutation.type === 'childList') {
            
            const THUMBNAILS = document.querySelectorAll(".thumbnail img");
            
            
            
            
            
//logika galerii gdy już elementy istnieją w dom:

const POPUP = document.querySelector(".popup");
const POPUP_CLOSE = document.querySelector(".popup__close");
const POPUP_IMG = document.querySelector(".popup__img");
const ARROW_LEFT = document.querySelector(".popup__arrow--left");
const ARROW_RIGHT = document.querySelector(".popup__arrow--right");
const POPUP_LIST = document.querySelector(".popup__list");

let POPUP_IMAGES = [];
let currentImgIndex;
let previousImgIndex;
let backPreviousImgIndex;




//////////////////////////functions:

const showNextImg = () => {
    if (currentImgIndex === THUMBNAILS.length - 1) {
        currentImgIndex = 0;
        previousImgIndex = THUMBNAILS.length - 1;
    } else {
        currentImgIndex++;
        previousImgIndex = currentImgIndex - 1;
    }
    POPUP_IMG.src = THUMBNAILS[currentImgIndex].src;
    
    if (currentImgIndex === THUMBNAILS.length - 1){
        POPUP_IMAGES[previousImgIndex].classList.remove('active');
    }
    else{
        POPUP_IMAGES[previousImgIndex].classList.remove('active'); 
    }
    
    POPUP_IMAGES[currentImgIndex].classList.add('active');
};



const showPreviousImg = () => {
    if (currentImgIndex === 0) {
        currentImgIndex = THUMBNAILS.length - 1;
        backPreviousImgIndex = 0;
    } else {
        currentImgIndex--;
        backPreviousImgIndex = currentImgIndex + 1;
    }
    POPUP_IMG.src = THUMBNAILS[currentImgIndex].src;
    
    
     if (currentImgIndex === 0){
        POPUP_IMAGES[backPreviousImgIndex].classList.remove('active');
    }
    else{
        POPUP_IMAGES[backPreviousImgIndex].classList.remove('active'); 
    }
    
    POPUP_IMAGES[currentImgIndex].classList.add('active');
};



const closePopup = () => {
    POPUP.classList.add("fade-out");
    setTimeout(() => {
        POPUP.classList.add("hidden");
        POPUP.classList.remove("fade-out");
    }, 600);
};





//galeria:
                         
THUMBNAILS.forEach((thumbnail, index) => {
    const showPopup = (e) => {
        
        
        POPUP.classList.remove("hidden");
        POPUP_IMG.src = e.target.src;
        currentImgIndex = index;
        
       
//list images below popup img:
        POPUP_LIST.innerHTML = "";

        for(let element of THUMBNAILS){
                let elementList = '<img class="element_list_img" src="' + element.src + '"/>';
                POPUP_LIST.innerHTML += elementList;    
                    }
        //elements of list below main popup photo:
        POPUP_IMAGES = [...document.querySelectorAll('.element_list_img')];
        POPUP_IMAGES[currentImgIndex].classList.add('active');
        
        POPUP_IMAGES.forEach((im, index2) => {
            
            //setting width of elements for list:
            let count = 100/POPUP_IMAGES.length;
            im.style.width = count + "%";
            
            im.addEventListener("click", (event) => {
                POPUP_IMG.src = event.target.src;
                
                //removing active class from previous foto after click
                for(let h of POPUP_IMAGES){
                    h.classList.remove('active');
                }
                
                //addind active class after click:
                POPUP_IMAGES[index2].classList.add('active');
                
                //changing actual index of photo:
                currentImgIndex = index2;
            });
        });
        
        
        
    };


    thumbnail.addEventListener("click", showPopup);
});





POPUP_CLOSE.addEventListener("click", closePopup);

ARROW_RIGHT.addEventListener("click", showNextImg);

ARROW_LEFT.addEventListener("click", showPreviousImg);




document.addEventListener("keydown", (e) => {
    if (!POPUP.classList.contains("hidden")) {
        if (e.keyCode === 39) {
            showNextImg();
        }

        if (e.keyCode === 37) {
            showPreviousImg();
        }

        if (e.keyCode === 27) {
            closePopup();
        }
    }
});

POPUP.addEventListener("click", (e) => {
    if (e.target === POPUP) {
        closePopup();
    }
});

 ////////////////koniec obslugi galerii   
      
          
          
          
        }
    }
};

const observer = new MutationObserver(callback);
observer.observe(targetNode, config);






///////////////////////////switch button:

const switchButton = document.querySelector("header button");


if(!localStorage.getItem("theme")){
   localStorage.setItem("theme", "dark");
}
else{
   if (localStorage.getItem("theme") === "dark") {
        document.querySelector("body").classList.remove("bodyLight");
        document.querySelector(".icon").classList.remove("iconLight");
        document.querySelector("header button").classList.remove("buttonLight");
        document.querySelector(".gallery").classList.remove("galleryLight");
      
    } else {
        document.querySelector("body").classList.add("bodyLight");
        document.querySelector(".icon").classList.add("iconLight");
        document.querySelector("header button").classList.add("buttonLight");
        document.querySelector(".gallery").classList.add("galleryLight");
       
    } 
}



switchButton.addEventListener("click", () => {
    
    if (localStorage.getItem("theme") === "light") {
        document.querySelector("body").classList.remove("bodyLight");
        document.querySelector(".icon").classList.remove("iconLight");
        document.querySelector("header button").classList.remove("buttonLight");
        document.querySelector(".gallery").classList.remove("galleryLight");
        localStorage.setItem("theme", "dark");
    } else {
        document.querySelector("body").classList.add("bodyLight");
        document.querySelector(".icon").classList.add("iconLight");
        document.querySelector("header button").classList.add("buttonLight");
        document.querySelector(".gallery").classList.add("galleryLight");
        localStorage.setItem("theme", "light");
    }

   
});












