// Show the selected screen
function nextScreen(screenNumber) {

    // Hide all screens
    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    // Show selected screen
    document
        .getElementById("screen" + screenNumber)
        .classList.add("active");
}

// Optional: Save selected permissions
function getSelectedPermissions() {

    const checkboxes = document.querySelectorAll(
        "#screen3 input[type='checkbox']"
    );

    const labels = [
        "Contacts",
        "Camera",
        "Microphone",
        "Location",
        "Analytics",
        "Personalized Features"
    ];

    let enabled = [];

    checkboxes.forEach((box, index) => {

        if (box.checked) {
            enabled.push(labels[index]);
        }

    });

    console.log("Enabled Permissions:", enabled);
}

// Automatically save permissions before moving
document.addEventListener("DOMContentLoaded", () => {

    const continueBtn = document.querySelector("#screen3 button");

    continueBtn.addEventListener("click", getSelectedPermissions);

});