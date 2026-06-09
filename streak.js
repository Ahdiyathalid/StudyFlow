const streakElement =
document.getElementById("streakCount");

const today =
new Date().toDateString();

const lastLogin =
localStorage.getItem("lastLogin");

let streak =
parseInt(
localStorage.getItem("streak")
) || 0;

if(lastLogin !== today){

    const yesterday =
    new Date();

    yesterday.setDate(
    yesterday.getDate()-1
    );

    if(
    lastLogin ===
    yesterday.toDateString()
    ){

        streak++;

    }else{

        streak = 1;

    }

    localStorage.setItem(
    "streak",
    streak
    );

    localStorage.setItem(
    "lastLogin",
    today
    );

}

streakElement.textContent =
`${streak} Hari`;