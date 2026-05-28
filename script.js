alert("Chào mừng đến với Web Tin Tức Công Nghệ");
function updateClock(){

    let now = new Date();

    let time = now.toLocaleTimeString();

    document.getElementById("clock").innerHTML = time;
}

setInterval(updateClock,1000);
function searchNews(){

    let keyword =
    document.getElementById("searchInput")
    .value.toLowerCase();

    if(keyword.includes("ai")){

        window.location.href = "ai.html";
    }

    else if(
        keyword.includes("điện thoại") ||
        keyword.includes("iphone") ||
        keyword.includes("samsung")
    ){

        window.location.href = "dienthoai.html";
    }

    else if(
        keyword.includes("laptop")
    ){

        window.location.href = "laptop.html";
    }

    else{

        alert("Không tìm thấy tin tức");
    }
}
document.getElementById("searchInput")
.addEventListener("keypress",function(event){

    if(event.key === "Enter"){

        searchNews();
    }
});
let images = [

"https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200",

"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200",

"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200"

];

let index = 0;

function changeSlide(){

    document.getElementById("slide")
    .src = images[index];

    index++;

    if(index >= images.length){

        index = 0;
    }
}

setInterval(changeSlide,3000);