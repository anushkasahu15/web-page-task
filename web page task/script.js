// Fetch a random quote from Quotable API
fetch("https://api.quotable.io/random")
  .then(response => response.json())
  .then(data => {
    document.getElementById("quote").textContent = `"${data.content}" — ${data.author}`;
  })
  .catch(error => {
    document.getElementById("quote").textContent = "Could not load quote. Try again later.";
    console.error("Quote fetch error:", error);
  });
