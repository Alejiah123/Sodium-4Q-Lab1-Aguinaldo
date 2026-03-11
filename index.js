function validateForm() {
    let userName = document.forms["grocery-form"]["name"].value;
    document.forms["grocery-form"]["name"].value = userName.trim();
    
    if (userName.trim() === "") {
        alert("ENTER A NAME.");
        return false;
    }

    return true;
}