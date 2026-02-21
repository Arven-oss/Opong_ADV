const container = document.getElementById("user-container");
const errorMessage = document.getElementById("error-message");

async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const users = await response.json();
        displayUsers(users);

    } catch (error) {
        errorMessage.textContent = "Error: " + error.message;
    }
}

function displayUsers(users) {
    container.innerHTML = "";

    users.forEach(user => {
        const userDiv = document.createElement("div");

        userDiv.innerHTML = `
            <h3>${user.name}</h3>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>
            <hr>
        `;

        container.appendChild(userDiv);
    });
}

fetchUsers();