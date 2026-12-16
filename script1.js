
const studentForm = document.getElementById("stdform");

const studentTableBody = document.getElementById("studenttablebody");

const emptyMessage = document.getElementById("emptyMessage");
const statusMessage = document.getElementById("statusMessage");

studentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!studentForm.checkValidity()) {
        studentForm.reportValidity();
        return;
    }

    const formData = new FormData(studentForm);

    const student = {
        firstName: formData.get("firstname").trim(),
        lastName: formData.get("lastname").trim(),
        email: formData.get("email").trim(),
        address: formData.get("address").trim(),
        pincode: formData.get("pincode").trim(),
        gender: formData.get("gender"),
        state: formData.get("state").trim(),
        country: formData.get("country").trim()
    };

    const hasEmptyValue = Object.values(student).some(function (value) {
        return !value;
    });

    if (hasEmptyValue) {
        statusMessage.textContent = "Please fill in all fields correctly.";
        return;
    }

    const newRow = document.createElement("tr");

    const studentDetails = [
        student.firstName,
        student.lastName,
        student.email,
        student.address,
        student.pincode,
        student.gender,
        student.state,
        student.country
    ];

    studentDetails.forEach(function (detail) {

        const newCell = document.createElement("td");

        newCell.textContent = detail;

        newRow.appendChild(newCell);
    });

    studentTableBody.appendChild(newRow);

    emptyMessage.hidden = true;

    statusMessage.textContent = "Student details submitted successfully!";

    studentForm.reset();

});
