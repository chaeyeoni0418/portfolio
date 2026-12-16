function applyChar() {
    const myChar = localStorage.getItem("myChar") || "우사기";
    document.querySelectorAll(".charName").forEach(function (el) {
        el.innerText = myChar;
    });
    document.querySelectorAll(".charImg").forEach(function (img) {
        img.src = "./img/" + myChar + ".png";
    });
}

applyChar();

if (window !== window.parent) {
    document.querySelectorAll('a[href="index.html"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
            e.preventDefault();
            window.parent.postMessage("close", "*");
        });
    });
}
