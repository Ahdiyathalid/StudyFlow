const calcDisplay =
document.getElementById(
"calcDisplay"
);

const calcButtons =
document.querySelectorAll(
".calc-buttons button"
);

let calcValue = "";

calcButtons.forEach(button=>{

    button.addEventListener(
    "click",()=>{

        const value =
        button.textContent;

        switch(value){

            case "C":

                calcValue = "";

                break;

            case "=":

                try{

                    calcValue =
                    eval(calcValue)
                    .toString();

                }catch{

                    calcValue =
                    "Error";

                }

                break;

            case "%":

                try{

                    calcValue =
                    (
                    parseFloat(calcValue)
                    /100
                    ).toString();

                }catch{

                    calcValue =
                    "Error";

                }

                break;

            default:

                calcValue += value;

        }

        calcDisplay.value =
        calcValue;

    });

});