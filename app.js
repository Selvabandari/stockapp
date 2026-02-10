// Mock stock data
const stocks = [
  { name: 'RELIANCE', price: 2345.50, signal: 'BUY' },
  { name: 'TCS', price: 3500.20, signal: 'SELL' },
  { name: 'HDFC', price: 1552.10, signal: 'HOLD' },
  { name: 'INFY', price: 1480.75, signal: 'BUY' },
  { name: 'ICICI', price: 670.80, signal: 'SELL' },
];

// Mock news data
const news = [
  { title: "RELIANCE stock surges after earnings report", sentiment: "positive" },
  { title: "TCS sees slowdown in quarterly growth", sentiment: "negative" },
  { title: "HDFC holds steady amid market volatility", sentiment: "neutral" },
];

// Function to display stocks
function displayStocks() {
  const stockList = document.getElementById("stock-list");
  stockList.innerHTML = ""; // clear existing

  stocks.forEach(stock => {
    const div = document.createElement("div");
    div.className = "stock-card";

    div.innerHTML = `
      <h2>${stock.name}</h2>
      <p>Price: ${stock.price}</p>
      <p class="signal ${stock.signal.toLowerCase()}">${stock.signal}</p>
    `;

    stockList.appendChild(div);
  });
}

// Function to display news
function displayNews() {
  const newsList = document.getElementById("news-list");
  newsList.innerHTML = "";

  news.forEach(item => {
    const div = document.createElement("div");
    div.className = "news-card";

    div.innerHTML = `
      <p class="${item.sentiment === 'positive' ? 'news-positive' :
                 item.sentiment === 'negative' ? 'news-negative' : 'news-neutral'}">
        ${item.title} (${item.sentiment.toUpperCase()})
      </p>
    `;

    newsList.appendChild(div);
  });
}

// Call functions to display data
displayStocks();
displayNews();