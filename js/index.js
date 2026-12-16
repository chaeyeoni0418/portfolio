const modal = document.getElementById("roomModal");
const frame = document.getElementById("roomFrame");

document.querySelectorAll(".room a").forEach(function (a) {
    a.addEventListener("click", function (e) {
        e.preventDefault();
        frame.src = a.getAttribute("href");
        modal.showModal();
    });
});

function closeRoom() {
    modal.close();
}

modal.addEventListener("close", function () {
    frame.src = "about:blank";
    applyChar();
});

window.addEventListener("message", function (e) {
    if (e.data === "close") closeRoom();
});

function toggleBgm() {
    const bgm = document.getElementById("bgm");
    const btn = document.getElementById("bgmBtn");
    if (bgm.paused) {
        bgm.play();
        btn.innerText = "🔊 BGM";
    } else {
        bgm.pause();
        btn.innerText = "🔇 BGM";
    }
}

let menuBtn = document.getElementById("menuBtn");
let menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
    if (menu.style.display == "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
});

AOS.init();