// Search button
function searchCars() {
    const location = document.getElementById("location").value;
    const pickupDate = document.getElementById("pickup-date").value;

    if (location === "" || pickupDate === "") {
        alert("Please enter your location and pickup date.");
        return;
    }

    alert("Great! Cars are available in " + location + " 🚗");
    
    document.getElementById("cars").scrollIntoView({
        behavior: "smooth"
    });
}


// Book Now buttons
function bookCar(carName) {
    alert("You selected " + carName + " 🚗\n\nThank you for choosing DriveEasy!");
}


// Login button
function loginUser() {
    window.location.href = "login.html";
}


// Contact form
function contactUser() {
    alert("Thank you for contacting DriveEasy! 😊");
}