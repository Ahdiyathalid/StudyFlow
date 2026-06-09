const spotifyFrame =
document.getElementById(
"spotifyFrame"
);

const spotifyUrl =
document.getElementById(
"spotifyUrl"
);

const saveSpotify =
document.getElementById(
"saveSpotify"
);

/* ========================= */
/* LOAD */
/* ========================= */

const savedSpotify =
localStorage.getItem(
"spotify_playlist"
);

if(savedSpotify){

    spotifyFrame.src =
    savedSpotify;

    spotifyUrl.value =
    savedSpotify;

}

/* ========================= */
/* SAVE */
/* ========================= */

saveSpotify.addEventListener(
"click",()=>{

    const url =
    spotifyUrl.value.trim();

    if(!url) return;

    spotifyFrame.src = url;

    localStorage.setItem(
        "spotify_playlist",
        url
    );

});