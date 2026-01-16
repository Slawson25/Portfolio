// Fetch a random quote from the API starts here //

/*function fetchQuote() {
  fetch('https://api.quotable.io/random')
    .then(response => response.json())
    .then(data => {
      const quoteElement = document.getElementById('quote-text');
      if (quoteElement) {
        quoteElement.textContent = `"${data.content}" — ${data.author}`;
      }
    })
    .catch(error => {
      const quoteElement = document.getElementById('quote-text');
      if (quoteElement) {
        quoteElement.textContent = "Couldn't load quote. Try again later.";
      }
    });
}

  //Wait until DOM is loaded before starting

  document.addEventListener('DOMContentLoaded', () => {
  fetchQuote(); // Load first quote immediately
  setInterval(fetchQuote, 60000); // Refresh every minute
}); */

const localQuotes = [
  { content: "Creativity is intelligence having fun.", author: "Albert Einstein" },
  { content: "Code is poetry.", author: "Automattic" },
  { content: "Design is thinking made visual.", author: "Saul Bass" }
];

function showLocalQuote() {
  const quote = localQuotes[Math.floor(Math.random() * localQuotes.length)];
  document.getElementById('quote-text').textContent = `"${quote.content}" — ${quote.author}`;
}

document.addEventListener('DOMContentLoaded', () => {
  showLocalQuote();
  setInterval(showLocalQuote, 60000);
});





