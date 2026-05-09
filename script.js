let convertBtn = document.getElementById("convertBtn");
let hourInput = document.getElementById("hoursInput");
let minuteInput = document.getElementById("minutesInput");
let errorMsgPara = document.getElementById("errorMsg");
let timeInSecondPara = document.getElementById("timeInSeconds");


convertBtn.onclick = function() {
    let hoursInputValue = parseInt(hourInput.value);
    let minutesInputValue = parseInt(minuteInput.value);

    if (hourInput.value === "") {
        errorMsgPara.textContent = "Please enter a valid number of hours.";
    } else if (minuteInput.value === "") {
        errorMsgPara.textContent = "Please enter a valid number of minutes.";
    } else {
        errorMsgPara.textContent = "";
        let total_seconds = (((hoursInputValue * 60) * 60) + minutesInputValue * 60) + "s";
        convertBtn.addEventListener("click", function(event) {
            if (event.type === "click") {
                timeInSecondPara.classList.add("time-in-second");
                timeInSecondPara.textContent = total_seconds;
            }
        })
    }
}
