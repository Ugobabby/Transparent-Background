const imgBox = document.querySelector(".img-box");
const imgWrap = document.querySelector(".img-wrap");
const originalImg = document.getElementById("originalImg");
const line = document.getElementById("line");

// Make image match container width
originalImg.style.width = imgBox.offsetWidth + "px";

imgBox.onmousemove = function(e){
    let boxRect = imgBox.getBoundingClientRect(); // better than offsetLeft
    let x = e.clientX - boxRect.left;

    // Prevent overflow
    if(x < 0) x = 0;
    if(x > boxRect.width) x = boxRect.width;

    imgWrap.style.width = x + "px";
    line.style.left = x + "px";
};


// Mouse support
imgBox.addEventListener("mousemove", moveSlider);

// Touch support (mobile)
imgBox.addEventListener("touchmove", moveSlider);