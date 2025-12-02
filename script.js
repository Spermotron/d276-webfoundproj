function updateDate() {
    document.getElementById("date").innerHTML = new Date().toDateString();
    console.log("resume successfully loaded to web browser");
}

window.onload = updateDate;