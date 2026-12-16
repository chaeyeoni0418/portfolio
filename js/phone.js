function change(name) {

    document.getElementById("name").innerText = name;

    if (name == "취미") {
        document.getElementById("talk").innerText =
            "누워서 드라마보기, 노래방가기";
    }

    else if (name == "음악") {
        document.getElementById("talk").innerText =
            "루시 - 낙화 , 리센느 - with, 피프티피프티 - carry on";
    }

    else if (name == "영화") {
        document.getElementById("name").innerText =
            "영화 · 드라마";

        document.getElementById("talk").innerText =
            "영화 추천 - 치이카와 / 인생 드라마 추천 - 스물다섯 스물하나, ";
    }

    else if (name == "여행") {
        document.getElementById("talk").innerText =
            " 일본의 분위기를 좋아한다. 그리고 나중에는 유럽여행을 꼭 가보고싶다!!!!";
    }
}