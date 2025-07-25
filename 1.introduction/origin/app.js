// Function to update the UI with basket items
function updateBasketUI() {
  const basketItems = JSON.parse(localStorage.getItem("basket")) || [];
  const basketList = document.getElementById("basket-items");
  basketList.innerHTML = "";
  basketItems.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    basketList.appendChild(li);
  });
}

// Setup the BroadcastChannel
const channel = new BroadcastChannel("basket_channel");
channel.onmessage = (event) => {
  if (event.data && event.data.action === "addItem") {
    updateBasketUI();
  }
};

// Add item to basket and broadcast
function addItemToBasket() {
  const input = document.getElementById("item-input");
  const item = input.value.trim();

  if (item) {
    let basket = JSON.parse(localStorage.getItem("basket")) || [];
    basket.push(item);
    localStorage.setItem("basket", JSON.stringify(basket));

    // Broadcast the change to other tabs/windows
    channel.postMessage({ action: "addItem" });

    // Clear the input
    input.value = "";
    updateBasketUI();
  }
}

// Event listener for adding item
document
  .getElementById("add-item-btn")
  .addEventListener("click", addItemToBasket);

// Set up origin and port info
document.getElementById("origin").textContent = window.location.origin;
document.getElementById("port").textContent = window.location.port;

// Initialize basket UI
updateBasketUI();
