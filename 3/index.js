const quotes=[
    "The best way to predict the future is to invent it. - Alan Kay",
    "Life is 10% what happens to us and 90% how we react to it. - Charles R. Swindoll",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "If you can dream it, you can achieve it. - Zig Ziglar",
    "Success is not the key to happiness. Happiness is the key to success. - Albert Schweitzer"
]
const usedIndexes = new Set()
const quoteElement = document.getElementById("quote")

function generateQuote(){
  if(usedIndexes.size >= quotes.length){
    usedIndexes.clear()
  }  
    while(true){ 
    const randomIdx = Math.floor(Math.random() * quotes.length)
    if(usedIndexes.has(randomIdx)) continue
    const quote = quotes [randomIdx]
    quoteElement.innerHTML = quote;
    usedIndexes.add(randomIdx)
    break;}
}