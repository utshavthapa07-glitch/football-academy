function validateForm() {
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let error = document.getElementById("error");

    if (!name || !email || !error) {
        console.log("Element not found!");
        return false;
    }

    if (name.value.trim() === "" || email.value.trim() === "") {
        error.innerText = "Please fill all fields!";
        return false;
    }

    error.innerText = "Successfully registered! ✅";
    return false;
}
function toggleInfo() {
    let info = document.getElementById("extraInfo");
    if (info.style.display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}