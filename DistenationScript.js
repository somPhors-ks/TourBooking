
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

// Card Slider
const slide = document.querySelectorAll("#choiceItemAll .card")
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

const slide2 = document.querySelectorAll(".choiceItem2 .card2")
let slideIndex2 = 0;
let intervalId2 = null;
init2();
function init2(){
    if(slide2.length > 0){
        slide2[slideIndex2].classList.add("displaySlide");
        intervalId2 = setInterval(nextSlide2, 5000);
    }
}
function showSllide2(index2){
    if(index2 >= slide2.length){
        slideIndex2 = 0;
    }
    else if(index2 < 0){
        slideIndex2 = slide2.length - 1;
    }
    slide2.forEach(slide2 => {
        slide2.classList.remove("displaySlide");
    });
    slide2[slideIndex2].classList.add("displaySlide");
}
function prevSlide2(){
    slideIndex2--;
    clearInterval(intervalId2);
    showSllide2(slideIndex2);
}
function nextSlide2(){
    slideIndex2++;
    clearInterval(intervalId2);
    showSllide2(slideIndex2);
}

const slide3 = document.querySelectorAll(".choiceItem3 .card3")
let slideIndex3 = 0;
let intervalId3 = null;
init3();
function init3(){
    if(slide3.length > 0){
        slide3[slideIndex3].classList.add("displaySlide");
        intervalId3 = setInterval(nextSlide3, 5000);
    }
}
function showSllide3(index3){
    if(index3 >= slide3.length){
        slideIndex3 = 0;
    }
    else if(index3 < 0){
        slideIndex3 = slide3.length - 1;
    }
    slide3.forEach(slide3 => {
        slide3.classList.remove("displaySlide");
    });
    slide3[slideIndex3].classList.add("displaySlide");
}
function prevSlide3(){
    slideIndex3--;
    clearInterval(intervalId3);
    showSllide3(slideIndex3);
}
function nextSlide3(){
    slideIndex3++;
    clearInterval(intervalId3);
    showSllide3(slideIndex3);
}

const slide4 = document.querySelectorAll(".choiceItem4 .card4")
let slideIndex4 = 0;
let intervalId4 = null;
init4();
function init4(){
    if(slide4.length > 0){
        slide4[slideIndex4].classList.add("displaySlide");
        intervalId4 = setInterval(nextSlide4, 5000);
    }
}
function showSllide4(index4){
    if(index4 >= slide4.length){
        slideIndex4 = 0;
    }
    else if(index4 < 0){
        slideIndex4 = slide4.length - 1;
    }
    slide4.forEach(slide4 => {
        slide4.classList.remove("displaySlide");
    });
    slide4[slideIndex4].classList.add("displaySlide");
}
function prevSlide4(){
    slideIndex4--;
    clearInterval(intervalId4);
    showSllide4(slideIndex4);
}
function nextSlide4(){
    slideIndex4++;
    clearInterval(intervalId4);
    showSllide4(slideIndex4);
}

// // Set default tab
setChoiceTab("all");

function setChoiceTab(tab) {
    // All content sections
    const sections = {
        all: "choiceItemAll",
        island: "choiceItemIsland",
        mount: "choiceItemMount",
        temple: "choiceItemTemple"
    };

    // All buttons
    const buttons = {
        all: "btn_Choice_All",
        island: "btn_Choice_Islands",
        mount: "btn_Choice_Mountains",
        temple: "btn_Choice_Temple"
    };

    // Hide all content
    Object.values(sections).forEach(id => {
        document.getElementById(id).style.display = "none";
    });

    // Reset all buttons
    Object.values(buttons).forEach(id => {
        document.getElementById(id).style.background = "none";
        document.getElementById(id).style.color = "black";
    });

    // Show active section
    document.getElementById(sections[tab]).style.display = "flex";

    // Highlight active button
    document.getElementById(buttons[tab]).style.background = "#0f1437";
    document.getElementById(buttons[tab]).style.color = "#ffffff";
}

// Button functions
function btn_Choice_All() { setChoiceTab("all"); }
function btn_Choice_Islands() { setChoiceTab("island"); }
function btn_Choice_Mountains() { setChoiceTab("mount"); }
function btn_Choice_Temple() { setChoiceTab("temple"); }



// DEFAULT ACTIVE TAB
setActiveTab2("all");

function setActiveTab2(tab) {
    // All content sections
    const sections = {
        all: "choiceItemAll2",
        mountain: "choiceItemMount2",
        temple: "choiceItemTemple2"
    };

    // All buttons
    const buttons = {
        all: "btn_Choice_All2",
        mountain: "btn_Choice_Mountains2",
        temple: "btn_Choice_Temple2"
    };

    // Hide all sections
    Object.values(sections).forEach(id => {
        document.getElementById(id).style.display = "none";
    });

    // Reset all buttons
    Object.values(buttons).forEach(id => {
        document.getElementById(id).style.background = "none";
        document.getElementById(id).style.color = "black";
    });

    // Show selected section
    document.getElementById(sections[tab]).style.display = "flex";

    // Activate selected button
    document.getElementById(buttons[tab]).style.background = "#0f1437";
    document.getElementById(buttons[tab]).style.color = "#ffffff";
}

// Button click functions
function btn_Choice_All2() {
    setActiveTab2("all");
}

function btn_Choice_Mountains2() {
    setActiveTab2("mountain");
}

function btn_Choice_Temple2() {
    setActiveTab2("temple");
}

// ALL
const slidesec2 = document.querySelectorAll("#choiceItemAll2 .card")
let slideIndexsec2 = 0;
let intervalIdsec2 = null;
initsec2();
function initsec2(){
    if(slidesec2.length > 0){
        slidesec2[slideIndexsec2].classList.add("displaySlide");
        intervalIdsec2 = setInterval(nextSlidesec2, 5000);
    }
}
function showSllidesec2(indexsec2){
    if(indexsec2 >= slidesec2.length){
        slideIndexsec2 = 0;
    }
    else if(indexsec2 < 0){
        slideIndexsec2 = slidesec2.length - 1;
    }
    slidesec2.forEach(slidesec2 => {
        slidesec2.classList.remove("displaySlide");
    });
    slidesec2[slideIndexsec2].classList.add("displaySlide");
}
function prevSlidesec2(){
    slideIndexsec2--;
    clearInterval(intervalIdsec2);
    showSllidesec2(slideIndexsec2);
}
function nextSlidesec2(){
    slideIndexsec2++;
    clearInterval(intervalIdsec2);
    showSllidesec2(slideIndexsec2);
}

//Mounts
const slidesec3 = document.querySelectorAll("#choiceItemMount2 .card3")
let slideIndexsec3 = 0;
let intervalIdsec3 = null;
initsec3();
function initsec3(){
    if(slidesec3.length > 0){
        slidesec3[slideIndexsec3].classList.add("displaySlide");
        intervalIdsec3 = setInterval(nextSlide3sec2, 5000);
    }
}
function showSlidesec3(indexsec3){
    if(indexsec3 >= slidesec3.length){
        slideIndexsec3 = 0;
    }
    else if(indexsec3 < 0){
        slideIndexsec3 = slidesec3.length - 1;
    }
    slidesec3.forEach(slidesec3 => {
        slidesec3.classList.remove("displaySlide");
    });
    slidesec3[slideIndexsec3].classList.add("displaySlide");
}
function prevSlide3sec2(){
    slideIndexsec3--;
    clearInterval(intervalIdsec3);
    showSlidesec3(slideIndexsec3);
}
function nextSlide3sec2(){
    slideIndexsec3++;
    clearInterval(intervalIdsec3);
    showSlidesec3(slideIndexsec3);
}

//temple
const slideesc4 = document.querySelectorAll("#choiceItemTemple2 .card4")
let slideIndexsec4 = 0;
let intervalIdsec4 = null;
initsec4();
function initsec4(){
    if(slideesc4.length > 0){
        slideesc4[slideIndexsec4].classList.add("displaySlide");
        intervalIdsec4 = setInterval(nextSlide4sec2, 5000);
    }
}
function showSllidesec4(indexsec4){
    if(indexsec4 >= slideesc4.length){
        slideIndexsec4 = 0;
    }
    else if(indexsec4 < 0){
        slideIndexsec4 = slideesc4.length - 1;
    }
    slideesc4.forEach(slideesc4 => {
        slideesc4.classList.remove("displaySlide");
    });
    slideesc4[slideIndexsec4].classList.add("displaySlide");
}
function prevSlide4sec2(){
    slideIndexsec4--;
    clearInterval(intervalIdsec4);
    showSllidesec4(slideIndexsec4);
}
function nextSlide4sec2(){
    slideIndexsec4++;
    clearInterval(intervalIdsec4);
    showSllidesec4(slideIndexsec4);
}



// Card Slider for China All
const slide1_sec3 = document.querySelectorAll("#choiceItemAllsec3 .card-sec")
let slideIndex1_sec3 = 0;
let intervalId1_sec3 = null;
init1_sec3();
function init1_sec3(){
    if(slide1_sec3.length > 0){
        slide1_sec3[slideIndex].classList.add("displaySlide");
        intervalId1_sec3 = setInterval(nextSlide1_sec3, 5000);
    }
}
function showSllide1_sec3(index1_sec3){
    if(index1_sec3 >= slide1_sec3.length){
        slideIndex1_sec3 = 0;
    }
    else if(index1_sec3 < 0){
        slideIndex1_sec3 = slide1_sec3.length - 1;
    }
    slide1_sec3.forEach(slide1_sec3 => {
        slide1_sec3.classList.remove("displaySlide");
    });
    slide1_sec3[slideIndex1_sec3].classList.add("displaySlide");
}
function prevSlide1_sec3(){
    slideIndex1_sec3--;
    clearInterval(intervalId1_sec3);
    showSllide1_sec3(slideIndex1_sec3);
}
function nextSlide1_sec3(){
    slideIndex1_sec3++;
    clearInterval(intervalId1_sec3);
    showSllide1_sec3(slideIndex1_sec3);
}

// Card Slider for China Island
const slide2_sec3 = document.querySelectorAll("#choiceItemIslandsec3 .card-sec2")
let slideIndex2_sec3 = 0;
let intervalId2_sec3 = null;
init2_sec3();
function init2_sec3(){
    if(slide2_sec3.length > 0){
        slide2_sec3[slideIndex].classList.add("displaySlide");
        intervalId2_sec3 = setInterval(nextSlide2_sec3, 5000);
    }
}
function showSllide2_sec3(index2_sec3){
    if(index2_sec3 >= slide2_sec3.length){
        slideIndex2_sec3 = 0;
    }
    else if(index2_sec3 < 0){
        slideIndex2_sec3 = slide2_sec3.length - 1;
    }
    slide2_sec3.forEach(slide2_sec3 => {
        slide2_sec3.classList.remove("displaySlide");
    });
    slide2_sec3[slideIndex2_sec3].classList.add("displaySlide");
}
function prevSlide2_sec3(){
    slideIndex2_sec3--;
    clearInterval(intervalId2_sec3);
    showSllide2_sec3(slideIndex2_sec3);
}
function nextSlide2_sec3(){
    slideIndex2_sec3++;
    clearInterval(intervalId2_sec3);
    showSllide2_sec3(slideIndex2_sec3);
}

// Card Slider for China Mountain
const slide3_sec3 = document.querySelectorAll("#choiceItemMountsec3 .card-sec3")
let slideIndex3_sec3 = 0;
let intervalId3_sec3 = null;
init3_sec3();
function init3_sec3(){
    if(slide3_sec3.length > 0){
        slide3_sec3[slideIndex].classList.add("displaySlide");
        intervalId3_sec3 = setInterval(nextSlide3_sec3, 5000);
    }
}
function showSllide3_sec3(index3_sec3){
    if(index3_sec3 >= slide3_sec3.length){
        slideIndex3_sec3 = 0;
    }
    else if(index3_sec3 < 0){
        slideIndex3_sec3 = slide3_sec3.length - 1;
    }
    slide3_sec3.forEach(slide3_sec3 => {
        slide3_sec3.classList.remove("displaySlide");
    });
    slide3_sec3[slideIndex3_sec3].classList.add("displaySlide");
}
function prevSlide3_sec3(){
    slideIndex3_sec3--;
    clearInterval(intervalId3_sec3);
    showSllide3_sec3(slideIndex3_sec3);
}
function nextSlide3_sec3(){
    slideIndex3_sec3++;
    clearInterval(intervalId3_sec3);
    showSllide3_sec3(slideIndex3_sec3);
}

// Card Slider for China Temple
const slide4_sec3 = document.querySelectorAll("#choiceItemTemplesec3 .card-sec4")
let slideIndex4_sec3 = 0;
let intervalId4_sec3 = null;
init4_sec3();
function init4_sec3(){
    if(slide4_sec3.length > 0){
        slide4_sec3[slideIndex].classList.add("displaySlide");
        intervalId4_sec3 = setInterval(nextSlide4_sec3, 5000);
    }
}
function showSllide4_sec3(index4_sec3){
    if(index4_sec3 >= slide4_sec3.length){
        slideIndex4_sec3 = 0;
    }
    else if(index4_sec3 < 0){
        slideIndex4_sec3 = slide4_sec3.length - 1;
    }
    slide4_sec3.forEach(slide4_sec3 => {
        slide4_sec3.classList.remove("displaySlide");
    });
    slide4_sec3[slideIndex4_sec3].classList.add("displaySlide");
}
function prevSlide4_sec3(){
    slideIndex4_sec3--;
    clearInterval(intervalId4_sec3);
    showSllide4_sec3(slideIndex4_sec3);
}
function nextSlide4_sec3(){
    slideIndex4_sec3++;
    clearInterval(intervalId4_sec3);
    showSllide4_sec3(slideIndex4_sec3);
}


//Button China tap
const ChinaAll_Btn = document.getElementById("choiceItemAllsec3");
const ChinaIsland_Btn = document.getElementById("choiceItemIslandsec3");
const ChinaMounts_Btn = document.getElementById("choiceItemMountsec3");
const ChinaTemple_Btn = document.getElementById("choiceItemTemplesec3");

document.getElementById("btn_Choice_AllChina").style.background = `#0f1437`;
document.getElementById("btn_Choice_AllChina").style.color = `#ffffff`;

ChinaIsland_Btn.style.display = `none`;
ChinaMounts_Btn.style.display = `none`;
ChinaTemple_Btn.style.display = `none`;

function btn_Choice_AllChina(){
    document.getElementById("btn_Choice_AllChina").style.background = `#0f1437`;
    document.getElementById("btn_Choice_AllChina").style.color = `#ffffff`;

    document.getElementById("btn_Choice_IslandsChina").style.background = `none`;
    document.getElementById("btn_Choice_IslandsChina").style.color = `black`;

    document.getElementById("btn_Choice_MountainsChina").style.background = `none`;
    document.getElementById("btn_Choice_MountainsChina").style.color = `black`;

    document.getElementById("btn_Choice_TempleChina").style.background = `none`;
    document.getElementById("btn_Choice_TempleChina").style.color = `black`;

    ChinaAll_Btn.style.display = `flex`;
    ChinaIsland_Btn.style.display = `none`;
    ChinaMounts_Btn.style.display = `none`;
    ChinaTemple_Btn.style.display = `none`;
}
function btn_Choice_IslandsChina(){
    document.getElementById("btn_Choice_AllChina").style.background = `none`;
    document.getElementById("btn_Choice_AllChina").style.color = `black`;
    
    document.getElementById("btn_Choice_IslandsChina").style.background = `#0f1437`;
    document.getElementById("btn_Choice_IslandsChina").style.color = `#ffffff`;

    document.getElementById("btn_Choice_MountainsChina").style.background = `none`;
    document.getElementById("btn_Choice_MountainsChina").style.color = `black`;

    document.getElementById("btn_Choice_TempleChina").style.background = `none`;
    document.getElementById("btn_Choice_TempleChina").style.color = `black`;

    ChinaAll_Btn.style.display = `none`;
    ChinaIsland_Btn.style.display = `flex`;
    ChinaMounts_Btn.style.display = `none`;
    ChinaTemple_Btn.style.display = `none`;
}
function btn_Choice_MountainsChina(){
    document.getElementById("btn_Choice_AllChina").style.background = `none`;
    document.getElementById("btn_Choice_AllChina").style.color = `black`;
    
    document.getElementById("btn_Choice_IslandsChina").style.background = `none`;
    document.getElementById("btn_Choice_IslandsChina").style.color = `black`;

    document.getElementById("btn_Choice_MountainsChina").style.background = `#0f1437`;
    document.getElementById("btn_Choice_MountainsChina").style.color = `#ffffff`;

    document.getElementById("btn_Choice_TempleChina").style.background = `none`;
    document.getElementById("btn_Choice_TempleChina").style.color = `black`;

    ChinaAll_Btn.style.display = `none`;
    ChinaIsland_Btn.style.display = `none`;
    ChinaMounts_Btn.style.display = `flex`;
    ChinaTemple_Btn.style.display = `none`;
}
function btn_Choice_TempleChina(){
    document.getElementById("btn_Choice_AllChina").style.background = `none`;
    document.getElementById("btn_Choice_AllChina").style.color = `black`;
    
    document.getElementById("btn_Choice_IslandsChina").style.background = `none`;
    document.getElementById("btn_Choice_IslandsChina").style.color = `black`;

    document.getElementById("btn_Choice_MountainsChina").style.background = `none`;
    document.getElementById("btn_Choice_MountainsChina").style.color = `black`;

    document.getElementById("btn_Choice_TempleChina").style.background = `#0f1437`;
    document.getElementById("btn_Choice_TempleChina").style.color = `#ffffff`;

    ChinaAll_Btn.style.display = `none`;
    ChinaIsland_Btn.style.display = `none`;
    ChinaMounts_Btn.style.display = `none`;
    ChinaTemple_Btn.style.display = `flex`;
}



// ============= Turkey ============= //

// Card Slider for Turkey All
const slide1_sec4turkey = document.querySelectorAll("#choiceItemAllsec4turkey .card-sec")
let slideIndex1_sec4turkey = 0;
let intervalId1_sec4turkey = null;
init1_sec4turkey();
function init1_sec4turkey(){
    if(slide1_sec4turkey.length > 0){
        slide1_sec4turkey[slideIndex].classList.add("displaySlide");
        intervalId1_sec4turkey = setInterval(nextSlide1_sec4Turkey, 5000);
    }
}
function showSllide1_sec4turkey(index1_sec4turkey){
    if(index1_sec4turkey >= slide1_sec4turkey.length){
        slideIndex1_sec4turkey = 0;
    }
    else if(index1_sec4turkey < 0){
        slideIndex1_sec4turkey = slide1_sec4turkey.length - 1;
    }
    slide1_sec4turkey.forEach(slide1_sec4turkey => {
        slide1_sec4turkey.classList.remove("displaySlide");
    });
    slide1_sec4turkey[slideIndex1_sec4turkey].classList.add("displaySlide");
}
function prevSlide1_sec4Turkey(){
    slideIndex1_sec4turkey--;
    clearInterval(intervalId1_sec4turkey);
    showSllide1_sec4turkey(slideIndex1_sec4turkey);
}
function nextSlide1_sec4Turkey(){
    slideIndex1_sec4turkey++;
    clearInterval(intervalId1_sec4turkey);
    showSllide1_sec4turkey(slideIndex1_sec4turkey);
}

// Card Slider for Turkey Popular
const slide2_sec4turkey = document.querySelectorAll("#choiceItemPopularsec4turkey .card-sec2")
let slideIndex2_sec4turkey = 0;
let intervalId2_sec4turkey = null;
init2_sec4turkey();
function init2_sec4turkey(){
    if(slide2_sec4turkey.length > 0){
        slide2_sec4turkey[slideIndex].classList.add("displaySlide");
        intervalId2_sec4turkey = setInterval(nextSlide2_sec4Turkey, 5000);
    }
}
function showSllide2_sec4turkey(index2_sec4turkey){
    if(index2_sec4turkey >= slide2_sec4turkey.length){
        slideIndex2_sec4turkey = 0;
    }
    else if(index2_sec4turkey < 0){
        slideIndex2_sec4turkey = slide2_sec4turkey.length - 1;
    }
    slide2_sec4turkey.forEach(slide2_sec4turkey => {
        slide2_sec4turkey.classList.remove("displaySlide");
    });
    slide2_sec4turkey[slideIndex2_sec4turkey].classList.add("displaySlide");
}
function prevSlide2_sec4Turkey(){
    slideIndex2_sec4turkey--;
    clearInterval(intervalId2_sec4turkey);
    showSllide2_sec4turkey(slideIndex2_sec4turkey);
}
function nextSlide2_sec4Turkey(){
    slideIndex2_sec4turkey++;
    clearInterval(intervalId2_sec4turkey);
    showSllide2_sec4turkey(slideIndex2_sec4turkey);
}

// Card Slider for Turkey Mount
const slide3_sec4turkey = document.querySelectorAll("#choiceItemMountsec4turkey .card-sec3")
let slideIndex3_sec4turkey = 0;
let intervalId3_sec4turkey = null;
init3_sec4turkey();
function init3_sec4turkey(){
    if(slide3_sec4turkey.length > 0){
        slide3_sec4turkey[slideIndex].classList.add("displaySlide");
        intervalId3_sec4turkey = setInterval(nextSlide3_sec4Turkey, 5000);
    }
}
function showSllide3_sec4turkey(index3_sec4turkey){
    if(index3_sec4turkey >= slide3_sec4turkey.length){
        slideIndex3_sec4turkey = 0;
    }
    else if(index3_sec4turkey < 0){
        slideIndex3_sec4turkey = slide3_sec4turkey.length - 1;
    }
    slide3_sec4turkey.forEach(slide3_sec4turkey => {
        slide3_sec4turkey.classList.remove("displaySlide");
    });
    slide3_sec4turkey[slideIndex3_sec4turkey].classList.add("displaySlide");
}
function prevSlide3_sec4Turkey(){
    slideIndex3_sec4turkey--;
    clearInterval(intervalId3_sec4turkey);
    showSllide3_sec4turkey(slideIndex3_sec4turkey);
}
function nextSlide3_sec4Turkey(){
    slideIndex3_sec4turkey++;
    clearInterval(intervalId3_sec4turkey);
    showSllide3_sec4turkey(slideIndex3_sec4turkey);
}

// Card Slider for Turkey Temple
const slide4_sec4turkey = document.querySelectorAll("#choiceItemTemplesec4turkey .card-sec4")
let slideIndex4_sec4turkey = 0;
let intervalId4_sec4turkey = null;
init4_sec4turkey();
function init4_sec4turkey(){
    if(slide4_sec4turkey.length > 0){
        slide4_sec4turkey[slideIndex].classList.add("displaySlide");
        intervalId4_sec4turkey = setInterval(nextSlide4_sec4Turkey, 5000);
    }
}
function showSllide4_sec4turkey(index4_sec4turkey){
    if(index4_sec4turkey >= slide4_sec4turkey.length){
        slideIndex4_sec4turkey = 0;
    }
    else if(index4_sec4turkey < 0){
        slideIndex4_sec4turkey = slide4_sec4turkey.length - 1;
    }
    slide4_sec4turkey.forEach(slide4_sec4turkey => {
        slide4_sec4turkey.classList.remove("displaySlide");
    });
    slide4_sec4turkey[slideIndex4_sec4turkey].classList.add("displaySlide");
}
function prevSlide4_sec4Turkey(){
    slideIndex4_sec4turkey--;
    clearInterval(intervalId4_sec4turkey);
    showSllide4_sec4turkey(slideIndex4_sec4turkey);
}
function nextSlide4_sec4Turkey(){
    slideIndex4_sec4turkey++;
    clearInterval(intervalId4_sec4turkey);
    showSllide4_sec4turkey(slideIndex4_sec4turkey);
}


//Button Turkey tap
const TurkeyAll_Btn = document.getElementById("choiceItemAllsec4turkey");
const TurkeyIsland_Btn = document.getElementById("choiceItemPopularsec4turkey");
const TurkeyMounts_Btn = document.getElementById("choiceItemMountsec4turkey");
const TurkeyTemple_Btn = document.getElementById("choiceItemTemplesec4turkey");

document.getElementById("btn_Choice_AllTurkey").style.background = `#0f1437`;
document.getElementById("btn_Choice_AllTurkey").style.color = `#ffffff`;

TurkeyIsland_Btn.style.display = `none`;
TurkeyMounts_Btn.style.display = `none`;
TurkeyTemple_Btn.style.display = `none`;

function btn_Choice_AllTurkey(){
    document.getElementById("btn_Choice_AllTurkey").style.background = `#0f1437`;
    document.getElementById("btn_Choice_AllTurkey").style.color = `#ffffff`;

    document.getElementById("btn_Choice_IslandsTurkey").style.background = `none`;
    document.getElementById("btn_Choice_IslandsTurkey").style.color = `black`;

    document.getElementById("btn_Choice_MountainsTurkey").style.background = `none`;
    document.getElementById("btn_Choice_MountainsTurkey").style.color = `black`;

    document.getElementById("btn_Choice_TempleTurkey").style.background = `none`;
    document.getElementById("btn_Choice_TempleTurkey").style.color = `black`;

    TurkeyAll_Btn.style.display = `flex`;
    TurkeyIsland_Btn.style.display = `none`;
    TurkeyMounts_Btn.style.display = `none`;
    TurkeyTemple_Btn.style.display = `none`;
}
function btn_Choice_IslandsTurkey(){
    document.getElementById("btn_Choice_AllTurkey").style.background = `none`;
    document.getElementById("btn_Choice_AllTurkey").style.color = `black`;
    
    document.getElementById("btn_Choice_IslandsTurkey").style.background = `#0f1437`;
    document.getElementById("btn_Choice_IslandsTurkey").style.color = `#ffffff`;

    document.getElementById("btn_Choice_MountainsTurkey").style.background = `none`;
    document.getElementById("btn_Choice_MountainsTurkey").style.color = `black`;

    document.getElementById("btn_Choice_TempleTurkey").style.background = `none`;
    document.getElementById("btn_Choice_TempleTurkey").style.color = `black`;

    TurkeyAll_Btn.style.display = `none`;
    TurkeyIsland_Btn.style.display = `flex`;
    TurkeyMounts_Btn.style.display = `none`;
    TurkeyTemple_Btn.style.display = `none`;
}
function btn_Choice_MountainsTurkey(){
    document.getElementById("btn_Choice_AllTurkey").style.background = `none`;
    document.getElementById("btn_Choice_AllTurkey").style.color = `black`;
    
    document.getElementById("btn_Choice_IslandsTurkey").style.background = `none`;
    document.getElementById("btn_Choice_IslandsTurkey").style.color = `black`;

    document.getElementById("btn_Choice_MountainsTurkey").style.background = `#0f1437`;
    document.getElementById("btn_Choice_MountainsTurkey").style.color = `#ffffff`;

    document.getElementById("btn_Choice_TempleTurkey").style.background = `none`;
    document.getElementById("btn_Choice_TempleTurkey").style.color = `black`;

    TurkeyAll_Btn.style.display = `none`;
    TurkeyIsland_Btn.style.display = `none`;
    TurkeyMounts_Btn.style.display = `flex`;
    TurkeyTemple_Btn.style.display = `none`;
}
function btn_Choice_TempleTurkey(){
    document.getElementById("btn_Choice_AllTurkey").style.background = `none`;
    document.getElementById("btn_Choice_AllTurkey").style.color = `black`;
    
    document.getElementById("btn_Choice_IslandsTurkey").style.background = `none`;
    document.getElementById("btn_Choice_IslandsTurkey").style.color = `black`;

    document.getElementById("btn_Choice_MountainsTurkey").style.background = `none`;
    document.getElementById("btn_Choice_MountainsTurkey").style.color = `black`;

    document.getElementById("btn_Choice_TempleTurkey").style.background = `#0f1437`;
    document.getElementById("btn_Choice_TempleTurkey").style.color = `#ffffff`;

    TurkeyAll_Btn.style.display = `none`;
    TurkeyIsland_Btn.style.display = `none`;
    TurkeyMounts_Btn.style.display = `none`;
    TurkeyTemple_Btn.style.display = `flex`;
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
