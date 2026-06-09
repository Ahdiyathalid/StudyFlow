const notesArea =
document.getElementById("notesArea");

const charCount =
document.getElementById("charCount");

const clearNote =
document.getElementById("clearNote");

const searchNote =
document.getElementById("searchNote");

/* ========================= */
/* LOAD NOTE */
/* ========================= */

notesArea.value =
localStorage.getItem("studyflow_notes")
|| "";

updateCount();

/* ========================= */
/* SAVE AUTO */
/* ========================= */

notesArea.addEventListener("input",()=>{

    localStorage.setItem(
        "studyflow_notes",
        notesArea.value
    );

    updateCount();

});

/* ========================= */
/* CHARACTER COUNT */
/* ========================= */

function updateCount(){

    charCount.textContent =
    `${notesArea.value.length} karakter`;

}

/* ========================= */
/* CLEAR NOTE */
/* ========================= */

clearNote.addEventListener("click",()=>{

    if(
        confirm(
        "Hapus seluruh catatan?"
        )
    ){

        notesArea.value = "";

        localStorage.removeItem(
        "studyflow_notes"
        );

        updateCount();

    }

});

/* ========================= */
/* SEARCH HIGHLIGHT */
/* ========================= */

searchNote.addEventListener("input",()=>{

    const keyword =
    searchNote.value.trim();

    if(keyword.length === 0){

        notesArea.style.border =
        "";

        return;

    }

    const found =
    notesArea.value
    .toLowerCase()
    .includes(
        keyword.toLowerCase()
    );

    notesArea.style.border =
    found
    ? "2px solid #22c55e"
    : "2px solid #ef4444";

});

const exportBtn =
document.getElementById(
"exportNotes"
);

if(exportBtn){

    exportBtn.addEventListener(
    "click",()=>{

        const blob =
        new Blob(
        [notesArea.value],
        {
            type:"text/plain"
        }
        );

        const url =
        URL.createObjectURL(
        blob
        );

        const a =
        document.createElement("a");

        a.href = url;

        a.download =
        "catatan-studyflow.txt";

        a.click();

        URL.revokeObjectURL(
        url
        );

    });

}