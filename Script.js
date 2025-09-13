// Get DOM Elements
const form = document.getElementById("entry-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const entriesList = document.getElementById("entries");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");
const balance = document.getElementById("balance");
const filters = document.querySelectorAll('input[name="filter"]');

let entries = JSON.parse(localStorage.getItem("entries")) || [];
let currentFilter = "all";

// Save to LocalStorage
function saveEntries() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

// Render Entries
function renderEntries() {
  entriesList.innerHTML = "";

  let filtered = entries.filter((entry) =>
    currentFilter === "all" ? true : entry.type === currentFilter
  );

  filtered.forEach((entry, index) => {
    let li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-gray-700 p-3 rounded shadow";

    li.innerHTML = `
      <span>${entry.description} - 
        <span class="${
          entry.type === "income" ? "text-green-400" : "text-red-400"
        }">
          ₹${entry.amount}
        </span>
      </span>
      <div class="flex gap-2">
        <button onclick="editEntry(${index})" 
          class="bg-yellow-500 hover:bg-yellow-600 px-2 py-1 rounded text-sm">Edit</button>
        <button onclick="deleteEntry(${index})" 
          class="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-sm">Delete</button>
      </div>
    `;
    entriesList.appendChild(li);
  });

  updateTotals();
}

// Update Totals
function updateTotals() {
  let income = entries
    .filter((e) => e.type === "income")
    .reduce((acc, e) => acc + e.amount, 0);
  let expense = entries
    .filter((e) => e.type === "expense")
    .reduce((acc, e) => acc + e.amount, 0);
  let bal = income - expense;

  totalIncome.textContent = `₹${income}`;
  totalExpense.textContent = `₹${expense}`;
  balance.textContent = `₹${bal}`;
}

// Add Entry
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const entry = {
    description: description.value,
    amount: +amount.value,
    type: form.type.value,
  };

  entries.push(entry);
  saveEntries();
  renderEntries();
  form.reset();
});

// Edit Entry
function editEntry(index) {
  const entry = entries[index];
  description.value = entry.description;
  amount.value = entry.amount;
  form.type.value = entry.type;

  // Remove old entry and re-add when submitted
  deleteEntry(index);
}

// Delete Entry
function deleteEntry(index) {
  entries.splice(index, 1);
  saveEntries();
  renderEntries();
}

// Filter
filters.forEach((filter) => {
  filter.addEventListener("change", (e) => {
    currentFilter = e.target.value;
    renderEntries();
  });
});

// Initial Render
renderEntries();
