let track = document.getElementById("sliderTrack");
let cardWidth = 320; // card width + margin
let position = 0;

function slideLeft() {
  if (position < 0) {
    position += cardWidth;
    track.style.transform = `translateX(${position}px)`;
  }
}

function slideRight() {
  const maxScroll = -(cardWidth * (track.children.length - 1));
  if (position > maxScroll) {
    position -= cardWidth;
    track.style.transform = `translateX(${position}px)`;
  }
}
function changeImage(smallImg) {
  let mainImg = document.getElementById("mainImage");
  mainImg.src = smallImg.src;
}
