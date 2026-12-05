const API = "/api/catering-packages";

const packageForm = document.getElementById("packageForm");

// LOAD ALL PACKAGES
async function loadPackages() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to load packages");
        }

        const packages = await response.json();
        displayPackages(packages);

    } catch (error) {
        alert("Unable to connect to Spring Boot server!");
        console.error(error);
    }
}

// DISPLAY PACKAGES
function displayPackages(packages) {
    const table = document.getElementById("packageTable");

    table.innerHTML = "";

    packages.forEach(item => {
        table.innerHTML += `
            <tr>
                <td>${item.packageId}</td>
                <td>${item.packageName}</td>
                <td>${item.foodCategory}</td>
                <td>${item.mealType}</td>
                <td>₹${item.pricePerPerson}</td>
                <td>${item.minimumGuests}</td>
                <td>${item.maximumGuests}</td>
                <td>${item.packageDescription}</td>
                <td>
                    <button class="edit-btn"
                        onclick="editPackage(${item.packageId})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deletePackage(${item.packageId})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

// ADD / UPDATE PACKAGE
packageForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("packageId").value;

    const packageData = {
        packageName: document.getElementById("packageName").value,
        foodCategory: document.getElementById("foodCategory").value,
        mealType: document.getElementById("mealType").value,
        pricePerPerson: Number(document.getElementById("pricePerPerson").value),
        minimumGuests: Number(document.getElementById("minimumGuests").value),
        maximumGuests: Number(document.getElementById("maximumGuests").value),
        packageDescription: document.getElementById("packageDescription").value
    };

    if (packageData.minimumGuests > packageData.maximumGuests) {
        alert("Minimum guests cannot exceed maximum guests!");
        return;
    }

    try {
        const response = await fetch(
            id ? `${API}/${id}` : API,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(packageData)
            }
        );

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        alert(id ? "Package updated successfully!" : "Package added successfully!");

        resetForm();
        loadPackages();

    } catch (error) {
        alert("Unable to save package!");
        console.error(error);
    }
});

// EDIT PACKAGE
async function editPackage(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Package not found");
        }

        const item = await response.json();

        document.getElementById("packageId").value = item.packageId;
        document.getElementById("packageName").value = item.packageName;
        document.getElementById("foodCategory").value = item.foodCategory;
        document.getElementById("mealType").value = item.mealType;
        document.getElementById("pricePerPerson").value = item.pricePerPerson;
        document.getElementById("minimumGuests").value = item.minimumGuests;
        document.getElementById("maximumGuests").value = item.maximumGuests;
        document.getElementById("packageDescription").value = item.packageDescription;

        document.getElementById("formTitle").innerText = "Update Catering Package";
        document.getElementById("submitBtn").innerText = "Update Package";

        window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (error) {
        alert("Package not found!");
        console.error(error);
    }
}

// DELETE PACKAGE
async function deletePackage(id) {
    if (!confirm("Are you sure you want to delete this package?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Package deleted successfully!");
        loadPackages();

    } catch (error) {
        alert("Unable to delete package!");
        console.error(error);
    }
}

// SEARCH PACKAGE BY ID
async function searchPackage() {
    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please enter package ID!");
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Package not found");
        }

        const item = await response.json();

        displayPackages([item]);

    } catch (error) {
        alert("Package not found!");
        console.error(error);
    }
}

// RESET FORM
function resetForm() {
    packageForm.reset();

    document.getElementById("packageId").value = "";
    document.getElementById("formTitle").innerText = "Add Catering Package";
    document.getElementById("submitBtn").innerText = "Add Package";
}

// LOAD DATA WHEN PAGE OPENS
loadPackages();