
// MSEND APP - VERSION 1.0

let walletBalance = 0;

function showMessage(service) {
  const messages = {
    "Add Money": "Add money feature is coming soon.",
    "Transfer": "Bank transfer feature is coming soon.",
    "Airtime": "Airtime purchase feature is coming soon.",
    "Data": "Data purchase feature is coming soon.",
    "Electricity": "Electricity payment feature is coming soon.",
    "TV Subscription": "TV subscription feature is coming soon.",
    "Transaction History": "Your transaction history will appear here."
  };

  alert("MSEND\n\n" + (messages[service] || "Coming soon!"));
}

// Display wallet balance
function updateBalance() {
  const balance = document.getElementById("balance");

  if (balance) {
    balance.textContent = walletBalance.toLocaleString(
      "en-NG",
      {
        style: "currency",
        currency: "NGN"
      }
    );
  }
}

// Start application
document.addEventListener("DOMContentLoaded", function() {
  updateBalance();
  console.log("MSEND application started successfully.");
});
