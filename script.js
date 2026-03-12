// Rating system

const stars = document.querySelectorAll(".star");

stars.forEach(star => {

star.addEventListener("click", function(){

let value = this.getAttribute("data-value");

let parent = this.parentElement;

let allStars = parent.querySelectorAll(".star");

allStars.forEach((s,index)=>{

if(index < value){
s.classList.add("active");
}else{
s.classList.remove("active");
}

});

});

});


// Modal

const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");
const detailBtns = document.querySelectorAll(".detailsBtn");
const movieTitle = document.getElementById("movieTitle");

detailBtns.forEach(btn=>{

btn.addEventListener("click", function(){

let card = this.parentElement;

let title = card.querySelector("h3").innerText;

movieTitle.innerText = title;

modal.style.display="block";

});

});

closeBtn.onclick = function(){

modal.style.display="none";

}

window.onclick = function(e){

if(e.target==modal){
modal.style.display="none";
}

}


// Search

const search = document.getElementById("search");

search.addEventListener("keyup", function(){

let filter = search.value.toLowerCase();

let cards = document.querySelectorAll(".movie-card");

cards.forEach(card=>{

let title = card.querySelector("h3").innerText.toLowerCase();

if(title.includes(filter)){
card.style.display="block";
}else{
card.style.display="none";
}

});

});


// Trailer

function watchTrailer(){

window.open("https://www.youtube.com/results?search_query=movie+trailer");

}