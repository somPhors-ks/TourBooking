
const slide = document.querySelectorAll(".carousel .card")
let slideIndex = 0;
let intervalId = null;
init();
function init(){
    if(slide.length > 0){
        slide[slideIndex].classList.add("displaySlide");
        intervalId = setInterval(nextSlide, 5000);
    }
}
function showSllide(index){
    if(index >= slide.length){
        slideIndex = 0;
    }
    else if(index < 0){
        slideIndex = slide.length - 1;
    }
    slide.forEach(slide => {
        slide.classList.remove("displaySlide");
    });
    slide[slideIndex].classList.add("displaySlide");
}
function prevSlide(){
    slideIndex--;
    clearInterval(intervalId);
    showSllide(slideIndex);
}
function nextSlide(){
    slideIndex++;
    clearInterval(intervalId);
    showSllide(slideIndex);
}


const slide2 = document.querySelectorAll(".carousel .card2")
let slideIndex22 = 0;
let intervalId22 = null;
init2();
function init2(){
    if(slide2.length > 0){
        slide2[slideIndex22].classList.add("displaySlide2");
        intervalId22 = setInterval(nextSlide2, 5000);
    }
}
function showSllide2(index2){
    if(index2 >= slide2.length){
        slideIndex22 = 0;
    }
    else if(index2 < 0){
        slideIndex22 = slide2.length - 1;
    }
    slide2.forEach(slide2 => {
        slide2.classList.remove("displaySlide2");
    });
    slide2[slideIndex22].classList.add("displaySlide2");
}
function prevSlide2(){
    slideIndex22--;
    clearInterval(intervalId22);
    showSllide2(slideIndex22);
}
function nextSlide2(){
    slideIndex22++;
    clearInterval(intervalId22);
    showSllide2(slideIndex22);
}


// Form Login
const form = document.getElementById("form");
const email = document.getElementById("email");
const pass = document.getElementById("form");
function loginBtn(){
    form.classList.add("showForm");
}
function closeBtn(){
    form.classList.remove("showForm");
}

//Information Form
function bookNowBtn(){
    document.getElementById("formInformation").classList.remove("hidden");
    document.body.style.overflowY = `hidden`;
}
function infoomationCloseBtn(){
    document.getElementById("formInformation").classList.add("hidden");
    document.body.style.overflowY = `scroll`;
}

//development

function developItem(){
    document.getElementById("formdevelop").classList.remove("hidden")
    document.body.style.overflowY = `hidden`;
}
function btnOk(){
    document.getElementById("formdevelop").classList.add("hidden")
    document.body.style.overflowY = `scroll`;
}