let picked = null;

function change(name) {
    picked = name;

    document.getElementById("photo").src = "./img/" + name + ".png";
    document.getElementById("name").innerText = name;

    if (name == "우사기") {
        document.getElementById("talk").innerText =
            "자유분방하고 장난기가 많은 까불이 우사기 o((>ω< ))o ";
    }

    else if (name == "치이카와") {
        document.getElementById("talk").innerText =
            "착하고 소심하며 겁이 많은 치이카와는 바보지만 귀엽습니다 ผ(•̀_•́ผ)";
    }

    else if (name == "하치와레") {
        document.getElementById("talk").innerText =
            "착하고 긍정적인 하치와레는 강해지고 싶어해요!! 아자자! (>'-'<)";
    }

    else if (name == "쿠리만쥬") {
        document.getElementById("talk").innerText =
            "여유롭고 느긋한 쿠리만쥬! 술꾼이라고도 할수있어요 ㅎㅎ \(￣︶￣*\))";
    }

    else if (name == "시사") {
        document.getElementById("talk").innerText =
            "시사는 자신의 목표를 이루기 위해 꾸준히 공부하는 모범생 ✍️(◔◡◔)";
    }

    else if (name == "모몽가") {
        document.getElementById("talk").innerText =
            "귀여운 외모에 속지마세요! 무슨 꿍꿍이가 있는게 분명해여,, (¬_¬ )";
    }
}

function save() {
    if (picked === null) {
        alert("캐릭터 및 별명 선택하기");
        return;
    }
    localStorage.setItem("myChar", picked);
    applyChar();
}
