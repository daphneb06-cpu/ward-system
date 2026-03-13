let mrnCounter = localStorage.getItem("mrnCounter") || 1;

// Generate MRN
function generateMRN() {
    let mrn = "MRN-" + String(mrnCounter).padStart(4, '0');
    document.getElementById("mrn").value = mrn;
}

// Login
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "nurse" && password === "1234") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainSystem").style.display = "block";
        generateMRN();
    } else {
        document.getElementById("loginError").innerText = "Invalid login";
    }
}

// Add Patient
function addPatient() {
    let mrn = document.getElementById("mrn").value;
    let lastName = document.getElementById("lastName").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let diagnosis = document.getElementById("diagnosis").value;
    let admissionDate = document.getElementById("admissionDate").value;
    let physician = document.getElementById("physician").value;
    let philhealth = document.getElementById("philhealth").value;
    let address = document.getElementById("address").value;

    let table = document.getElementById("patientTable").getElementsByTagName('tbody')[0];
    let row = table.insertRow();

    row.insertCell(0).innerText = mrn;
    row.insertCell(1).innerText = lastName;
    row.insertCell(2).innerText = age;
    row.insertCell(3).innerText = gender;
    row.insertCell(4).innerText = diagnosis;
    row.insertCell(5).innerText = admissionDate;
    row.insertCell(6).innerText = physician;
    row.insertCell(7).innerText = philhealth;
    row.insertCell(8).innerText = address;

    mrnCounter++;
    localStorage.setItem("mrnCounter", mrnCounter);
    generateMRN();

    // Clear inputs
    document.getElementById("lastName").value = "";
    document.getElementById("age").value = "";
    document.getElementById("diagnosis").value = "";
    document.getElementById("admissionDate").value = "";
    document.getElementById("physician").value = "";
    document.getElementById("address").value = "";
}

// Export CSV
function exportToExcel() {
    let table = document.getElementById("patientTable");
    let csv = [];
    for (let i = 0; i < table.rows.length; i++) {
        let row = [];
        let cols = table.rows[i].querySelectorAll("td, th");
        for (let j = 0; j < cols.length; j++) {
            row.push(cols[j].innerText.trim());
        }
        csv.push(row.join(","));
    }

    let csvFile = new Blob([csv.join("\n")], { type: "text/csv" });
    let downloadLink = document.createElement("a");
    downloadLink.download = "WardPatients.csv";
    downloadLink.href = window.URL.createObjectURL(csvFile);
    downloadLink.style.display = "none";
    document.body.appendChild(downloadLink);
    downloadLink.click();
}

// Scroll to form
function scrollToForm() {
    document.getElementById("patientForm").scrollIntoView({ behavior: "smooth" });
}