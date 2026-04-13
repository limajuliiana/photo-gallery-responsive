function upDate(previewPic){
    console.log("Mouse over:", previewPic.alt);

    document.getElementById("image").innerHTML = previewPic.alt;
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo(){
    document.getElementById("image").innerHTML = "Hover over or tab to an image below to display here.";
    document.getElementById("image").style.backgroundImage = "url('')";
}

function addTabIndex(){
    console.log("Page loaded and tabindex added");
    let previewImages = document.querySelectorAll(".preview");
    for (let i = 0; i < previewImages.length; i++) {
        previewImages[i].setAttribute("tabindex", "0");
        }
}