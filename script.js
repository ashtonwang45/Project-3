// Store the original two customers in a JSON string
const initialCustomersJSON = `[
    {
        "customerId": "CUST-001",
        "firstName": "Alice",
        "lastName": "Smith",
        "email": "alice.smith@example.com",
        "phone": "555-0101",
        "address": "123 Maple St",
        "city": "Springfield",
        "state": "IL",
        "zipCode": "62701",
        "status": "Active"
    },
    {
        "customerId": "CUST-002",
        "firstName": "Bob",
        "lastName": "Johnson",
        "email": "bob.j@example.com",
        "phone": "555-0102",
        "address": "456 Oak Ave",
        "city": "Metropolis",
        "state": "NY",
        "zipCode": "10001",
        "status": "Inactive"
    }
]`;

// Convert the JSON string into a JavaScript array of customer objects
const customers = JSON.parse(initialCustomersJSON);

// Get references to the HTML form and the customer display container
const customerForm = document.getElementById("customerForm");
const customerList = document.getElementById("customerList");

// Function to display all customers in the array as HTML cards
function renderCustomers() {
    // Clear the existing cards before re-rendering the updated array
    customerList.innerHTML = "";

    // Loop through each customer object in the customers array
    for (const customer of customers) {
        // Create a new div element for the customer card
        const card = document.createElement("div");
        card.className = "customer-card";

        // Choose a CSS class for the status badge color
        let statusClass = "status-active";
        if (customer.status === "Pending") {
            statusClass = "status-pending";
        } else if (customer.status === "Inactive") {
            statusClass = "status-inactive";
        }

        // Populate the card using innerHTML
        card.innerHTML = `
            <h3>${customer.firstName} ${customer.lastName}</h3>
            <p class="customer-id">${customer.customerId}</p>
            <p><strong>Email:</strong> ${customer.email}</p>
            <p><strong>Phone:</strong> ${customer.phone}</p>
            <p><strong>Address:</strong> ${customer.address}</p>
            <p><strong>Location:</strong> ${customer.city}, ${customer.state} ${customer.zipCode}</p>
            <span class="status-badge ${statusClass}">${customer.status}</span>
        `;

        // Add the completed customer card to the page
        customerList.appendChild(card);
    }
}

// Listen for form submission when the user clicks "Add Customer to Array"
customerForm.addEventListener("submit", function (event) {
    // Stop the page from refreshing when the form is submitted
    event.preventDefault();

    // Retrieve values entered into the form using document.getElementById().value
    const customerId = document.getElementById("customerId").value;
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const state = document.getElementById("state").value;
    const zipCode = document.getElementById("zipCode").value;
    const status = document.getElementById("status").value;

    // Create a new customer object from the form inputs
    const newCustomer = {
        customerId: customerId,
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        address: address,
        city: city,
        state: state,
        zipCode: zipCode,
        status: status
    };

    // Add the new customer object to the customers array
    customers.push(newCustomer);

    // Refresh the customer directory on the page
    renderCustomers();

    // Clear the form inputs after adding the customer
    customerForm.reset();
});

// Display the starting customers (Alice and Bob) when the page first loads
renderCustomers();
