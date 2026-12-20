const images = document.querySelectorAll(".gallery img");

let currentIndex = 0;

const lightbox = document.createElement("div");

lightbox.id = "lightbox";

lightbox.innerHTML = `
    <button id="close">✖</button>
    <button id="prev">❮</button>
    <img id="lightbox-img">
    <button id="next">❯</button>
`;

document.body.appendChild(lightbox);

const lightboxImg = document.getElementById("lightbox-img");

function showImage(index) {
    currentIndex = index;
    lightboxImg.src = images[currentIndex].src;
    lightbox.style.display = "flex";
}

images.forEach((img, index) => {
    img.addEventListener("click", () => {
        showImage(index);
    });
});

document.getElementById("close").onclick = () => {
    lightbox.style.display = "none";
};

document.getElementById("next").onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
};

document.getElementById("prev").onclick = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
};