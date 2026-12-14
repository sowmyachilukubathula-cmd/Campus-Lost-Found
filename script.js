
// Get HTML Elements

const itemForm = document.getElementById("itemForm");

const itemsContainer =
    document.getElementById("itemsContainer");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const typeFilter =
    document.getElementById("typeFilter");


// Sample Items

const sampleItems = [
    {
        id: 1,
        name: "Black Wallet",
        type: "Lost",
        category: "Accessories",
        location: "College Library",
        description: "Black wallet with a simple design."
    },

    {
        id: 2,
        name: "Scientific Calculator",
        type: "Found",
        category: "Electronics",
        location: "Computer Lab",
        description: "Calculator found near a desk."
    },

    {
        id: 3,
        name: "Java Programming Book",
        type: "Lost",
        category: "Books",
        location: "Classroom",
        description: "Java book with a blue cover."
    }
];


// Get Saved Items from LocalStorage

let items;

if (localStorage.getItem("campusItems") === null) {

    items = sampleItems;

    localStorage.setItem(
        "campusItems",
        JSON.stringify(items)
    );

} else {

    items = JSON.parse(
        localStorage.getItem("campusItems")
    );

}


// Save Items Function

function saveItems() {

    localStorage.setItem(
        "campusItems",
        JSON.stringify(items)
    );

}


// Display Items Function

function displayItems() {

    // Get Search and Filter Values

    const searchText =
        searchInput.value.toLowerCase();

    const selectedCategory =
        categoryFilter.value;

    const selectedType =
        typeFilter.value;


    // Clear Previous Cards

    itemsContainer.innerHTML = "";


    // Filter Items

    const filteredItems = items.filter(function(item) {

        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.location.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesType =
            selectedType === "All" ||
            item.type === selectedType;

        return matchesSearch &&
               matchesCategory &&
               matchesType;

    });


    // Show Message if No Items Found

    if (filteredItems.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";

        message.textContent = "No items found.";

        itemsContainer.appendChild(message);

    }


    // Create Item Cards

    filteredItems.forEach(function(item) {

        const card = document.createElement("div");

        card.className = "item-card";


        const badge = document.createElement("span");

        badge.className = "item-type " + item.type;

        badge.textContent = item.type;


        const name = document.createElement("h3");

        name.textContent = item.name;


        const category = document.createElement("p");

        category.textContent =
            "Category: " + item.category;


        const location = document.createElement("p");

        location.textContent =
            "Location: " + item.location;


        const description = document.createElement("p");

        description.textContent =
            "Description: " + item.description;


        // Add Elements to Card

        card.append(
            badge,
            name,
            category,
            location,
            description
        );


        // Add Card to Website

        itemsContainer.appendChild(card);

    });


    // Update Statistics

    updateStats();

}


// Update Statistics Function

function updateStats() {

    document.getElementById("totalCount").textContent =
        items.length;

    document.getElementById("lostCount").textContent =
        items.filter(function(item) {
            return item.type === "Lost";
        }).length;

    document.getElementById("foundCount").textContent =
        items.filter(function(item) {
            return item.type === "Found";
        }).length;

}


// Submit Form

itemForm.addEventListener("submit", function(event) {

    // Prevent Page Refresh

    event.preventDefault();


    // Create New Item Object

    const newItem = {

        id: Date.now(),

        name: document.getElementById("itemName").value.trim(),

        type: document.getElementById("itemType").value,

        category: document.getElementById("itemCategory").value,

        location: document.getElementById("itemLocation").value.trim(),

        description:
            document.getElementById("itemDescription").value.trim()

    };


    // Add New Item to Array

    items.unshift(newItem);


    // Save Data

    saveItems();


    // Clear Form

    itemForm.reset();


    // Reset Filters to Show New Report

    searchInput.value = "";

    categoryFilter.value = "All";

    typeFilter.value = "All";


    // Display Updated Items

    displayItems();


    // Success Message

    alert("Your report has been submitted successfully!");

});


// Search Event

searchInput.addEventListener("input", displayItems);


// Category Filter Event

categoryFilter.addEventListener("change", displayItems);


// Type Filter Event

typeFilter.addEventListener("change", displayItems);


// Select Lost or Found from Home Buttons

const heroButtons =
    document.querySelectorAll(".hero-buttons a");

heroButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedType = button.dataset.type;

        document.getElementById("itemType").value =
            selectedType;

    });

});


// Display Items when Page Opens

displayItems();
