const STEP_COUNT = 8;
const UP_ARROW = `<i class="fa-solid fa-angle-up"></i>`;
const DOWN_ARROW = `<i class="fa-solid fa-angle-down"></i>`;

function init() {

    for (let i = 1; i <= STEP_COUNT; i++) {
        const stepBtn = document.getElementById(`step_btn_${i}`);
        const selectedStepDetails = document.getElementById(`stepDetails_${i}`); // the selected stepdetails to display
        const allArrowIcons = document.getElementsByClassName("stepArrow");
        stepBtn.addEventListener("click", () => {
            // hide all details
            const allDetails = document.getElementsByClassName("stepDetails");
            for (const detail of allDetails) {
                detail.classList.add("hidden");
            }
            // set all other arrows down
            for (const arrow of allArrowIcons) {
                const arrowId = Number(arrow.id.slice(-1)); // don't forget Str-Int conversion
                if(arrowId != i) {
                    arrow.innerHTML = DOWN_ARROW;
                }
                // current-element toggling behavior
                if (arrowId == i) {
                    if (arrow.innerHTML.includes("up")) {
                        arrow.innerHTML = DOWN_ARROW;
                        selectedStepDetails.classList.add("hidden");
                    } else {
                        arrow.innerHTML = UP_ARROW;
                        selectedStepDetails.classList.remove("hidden");
                    }
                }
            }
        });
    }
}

window.onload = init;