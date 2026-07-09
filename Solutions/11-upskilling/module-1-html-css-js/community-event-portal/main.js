console.log("Welcome to the Community Portal");

const registrationCounter = {};
let unsavedFormChanges = false;

class CommunityEvent {
  constructor(name, date, category, seats, location, fee) {
    this.name = name;
    this.date = date;
    this.category = category;
    this.seats = seats;
    this.location = location;
    this.fee = fee;
  }
}

CommunityEvent.prototype.checkAvailability = function checkAvailability() {
  return new Date(this.date) >= new Date() && this.seats > 0;
};

let events = [
  new CommunityEvent("Jazz Evening", "2027-02-12", "music", 25, "Central Park", 10),
  new CommunityEvent("Baking Workshop", "2027-03-03", "workshop", 12, "Town Hall", 20),
  new CommunityEvent("Community Marathon", "2027-04-18", "sports", 40, "City Stadium", 5),
  new CommunityEvent("Past Art Meet", "2024-01-10", "workshop", 0, "Gallery", 0)
];

function addEvent(event) {
  events.push(event);
}

function trackCategory(category) {
  let total = 0;
  return function increment() {
    total += 1;
    registrationCounter[category] = total;
    return total;
  };
}

const musicRegistrationTracker = trackCategory("music");

function filterEventsByCategory(category, callback = item => item) {
  const clonedEvents = [...events];
  return clonedEvents
    .filter(event => category === "all" || event.category === category)
    .map(callback);
}

function renderEvents(list = events) {
  const container = document.querySelector("#eventCards");
  container.innerHTML = "";
  list.filter(event => event.checkAvailability()).forEach(event => {
    const { name, date, category, seats, location, fee } = event;
    const card = document.createElement("article");
    card.className = "eventCard";
    card.innerHTML = `
      <h3>${category.toUpperCase()}: ${name}</h3>
      <p>${location} | ${date}</p>
      <p>${seats} seats left | Fee: $${fee}</p>
      <button type="button">Register</button>
      <button type="button" class="cancel">Cancel</button>
    `;
    card.querySelector("button").onclick = () => registerUser(event);
    card.querySelector(".cancel").onclick = () => {
      event.seats += 1;
      renderEvents();
    };
    container.appendChild(card);
  });
}

function registerUser(event) {
  try {
    if (!event.checkAvailability()) {
      throw new Error("Event is full or not upcoming");
    }
    event.seats--;
    if (event.category === "music") musicRegistrationTracker();
    renderEvents();
  } catch (error) {
    document.querySelector("#formError").textContent = error.message;
  }
}

function validatePhone() {
  const phone = document.querySelector("#phone").value;
  document.querySelector("#formError").textContent = /^\d{10}$/.test(phone) || phone === "" ? "" : "Enter a valid 10 digit phone number";
}

function showFee() {
  const selected = document.querySelector("#eventType").value;
  const event = events.find(item => item.category === selected);
  document.querySelector("#fee").textContent = event ? `Selected event fee: $${event.fee}` : "";
}

function savePreference() {
  const value = document.querySelector("#eventType").value;
  localStorage.setItem("preferredEventType", value);
  sessionStorage.setItem("lastEventType", value);
}

function clearPreferences() {
  localStorage.clear();
  sessionStorage.clear();
  document.querySelector("#eventType").value = "";
  showFee();
}

function enlargeImage(image) {
  image.classList.toggle("enlarged");
}

function videoReady() {
  document.querySelector("#videoStatus").textContent = "Video ready to play";
}

function findNearbyEvents() {
  const output = document.querySelector("#coordinates");
  navigator.geolocation.getCurrentPosition(
    position => {
      output.textContent = `Latitude: ${position.coords.latitude}, Longitude: ${position.coords.longitude}`;
    },
    error => {
      output.textContent = `Unable to locate events: ${error.message}`;
    },
    { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
  );
}

function fetchEventsWithThen() {
  document.querySelector("#loading").hidden = false;
  return fetch("events.json")
    .then(response => response.json())
    .then(data => data.map(item => new CommunityEvent(item.name, item.date, item.category, item.seats, item.location, item.fee)))
    .catch(error => {
      console.log("Fetch failed", error);
      return events;
    })
    .finally(() => {
      document.querySelector("#loading").hidden = true;
    });
}

async function loadEvents() {
  document.querySelector("#loading").hidden = false;
  try {
    const response = await fetch("events.json");
    const data = await response.json();
    events = data.map(item => new CommunityEvent(item.name, item.date, item.category, item.seats, item.location, item.fee));
  } catch (error) {
    console.log("Using local events after async fetch failure", error);
  } finally {
    document.querySelector("#loading").hidden = true;
    renderEvents();
  }
}

async function postRegistration(payload) {
  await new Promise(resolve => setTimeout(resolve, 600));
  return fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

window.addEventListener("load", () => {
  alert("Page fully loaded");
  const savedType = localStorage.getItem("preferredEventType");
  if (savedType) {
    document.querySelector("#eventType").value = savedType;
    showFee();
  }
  loadEvents();
});

window.addEventListener("beforeunload", event => {
  if (unsavedFormChanges) {
    event.preventDefault();
    event.returnValue = "";
  }
});

document.querySelector("#categoryFilter").onchange = event => {
  renderEvents(filterEventsByCategory(event.target.value));
};

document.querySelector("#quickSearch").addEventListener("keydown", event => {
  setTimeout(() => {
    const term = event.target.value.toLowerCase();
    renderEvents(events.filter(item => item.name.toLowerCase().includes(term)));
  });
});

document.querySelector("#feedback").addEventListener("keyup", event => {
  document.querySelector("#charCount").textContent = `${event.target.value.length} characters`;
});

document.querySelector("#registrationForm").addEventListener("input", () => {
  unsavedFormChanges = true;
});

document.querySelector("#registrationForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  const { name, email, eventType } = form.elements;
  console.log("Submitting registration", { name: name.value, email: email.value, eventType: eventType.value });

  if (!name.value || !email.value || !eventType.value) {
    document.querySelector("#formError").textContent = "Name, email, and event type are required.";
    return;
  }

  const payload = { name: name.value, email: email.value, eventType: eventType.value };
  try {
    await postRegistration(payload);
    document.querySelector("#confirmation").textContent = "Registration submitted successfully.";
    unsavedFormChanges = false;
  } catch (error) {
    document.querySelector("#formError").textContent = "Registration failed. Please try again.";
  }
});

$("#registerBtn").click(function () {
  $("#eventCards").fadeOut(100).fadeIn(100);
});

console.log("Framework note: React or Vue helps organize large portals into reusable components and predictable state flows.");
console.log("Object entries sample", Object.entries(events[0]));
