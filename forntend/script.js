
let currentBuses = [];

// ===============================
// 1. SEARCH BUSES FROM DJANGO API
// ===============================

document.getElementById("searchForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    let from = document.getElementById("from").value.trim();
    let to = document.getElementById("to").value.trim();

    try {
        const response = await fetch("http://127.0.0.1:8000/api/buses/");

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        // Handle both possible JSON response formats
        let buses = Array.isArray(data) ? data : data.buses;

        // Filter buses based on source and destination
        currentBuses = buses.filter(bus =>
            bus.source.toLowerCase() === from.toLowerCase() &&
            bus.destination.toLowerCase() === to.toLowerCase()
        );

        let output = "";

        if (currentBuses.length === 0) {
            output = "<p>No buses found.</p>";
        } else {

            currentBuses.forEach((bus, index) => {

                output += `
                    <div class="bus-card">

                        <h3>${bus.name}</h3>

                        <p>${bus.source} to ${bus.destination}</p>

                        <p>Departure: ${bus.departure_time}</p>

                        <p>Price: ₹${bus.price}</p>

                        <button onclick="selectBus(${index})">
                            Select Bus
                        </button>

                    </div>
                `;
            });
        }

        document.getElementById("busResults").innerHTML = output;

    } catch (error) {

        console.log("Backend connection error:", error);

        alert("Unable to connect to Django!");

    }
});


// ===============================
// 2. SEAT SELECTION VARIABLES
// ===============================

let selectedSeats = [];

let ticketPrice = 0;

// Temporary booked seats
const bookedSeats = [3, 7, 12];


// ===============================
// 3. SELECT BUS
// ===============================

function selectBus(index) {

    const bus = currentBuses[index];

    ticketPrice = Number(bus.price);

    selectedSeats = [];

    document.getElementById("total").textContent = "0";

    document.getElementById("selectedSeats").textContent = "None";

    createSeats();

    document.querySelector(".seat-section").scrollIntoView({
        behavior: "smooth"
    });
}


// ===============================
// 4. CREATE SEATS
// ===============================

function createSeats() {

    let output = "";

    for (let i = 1; i <= 20; i++) {

        let booked = bookedSeats.includes(i);

        output += `
            <button
                class="seat ${booked ? 'booked' : ''}"
                ${booked ? 'disabled' : ''}
                onclick="toggleSeat(${i}, this)">

                ${i}

            </button>
        `;
    }

    document.getElementById("seats").innerHTML = output;
}


// ===============================
// 5. SELECT / DESELECT SEATS
// ===============================

function toggleSeat(number, button) {

    if (selectedSeats.includes(number)) {

        selectedSeats = selectedSeats.filter(seat => seat !== number);

        button.classList.remove("selected");

    } else {

        selectedSeats.push(number);

        button.classList.add("selected");

    }

    document.getElementById("selectedSeats").textContent =
        selectedSeats.length ? selectedSeats.join(", ") : "None";


    // Calculate total ticket price

    document.getElementById("total").textContent =
        selectedSeats.length * ticketPrice;
}


// ===============================
// 6. BOOK TICKET
// ===============================

document.getElementById("bookBtn").addEventListener("click", function() {

    if (selectedSeats.length === 0) {

        alert("Please select your seats!");

        return;
    }

    alert(
        "Booking successful!\nSeats: " +
        selectedSeats.join(", ") +
        "\nTotal: ₹" +
        selectedSeats.length * ticketPrice
    );

});



