const images=document.querySelectorAll(".gallery img");

const lightbox=document.getElementById("lightbox");
const lightboxImg=document.getElementById("lightbox-img");

let index=0;

function openLightbox(img){

lightbox.style.display="flex";

lightboxImg.src=img.src;

index=[...images].indexOf(img);

}

document.getElementById("close").onclick=function(){

lightbox.style.display="none";

}

document.getElementById("next").onclick=function(){

index=(index+1)%images.length;

lightboxImg.src=images[index].src;

}

document.getElementById("prev").onclick=function(){

index=(index-1+images.length)%images.length;

lightboxImg.src=images[index].src;

}

function filterSelection(category){

const items=document.querySelectorAll(".image");

items.forEach(item=>{

if(category=="all"||item.classList.contains(category))
item.style.display="block";
else
item.style.display="none";

});

}