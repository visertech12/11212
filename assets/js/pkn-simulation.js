const PKN_STORAGE_KEY = 'pkn_data';

// Configuration
const SIMULATION_INTERVAL = 2000;
const MIN_PRICE = 0.001;
const MAX_PRICE = 0.01;
const BASE_PRICE = 0.0045; // For percentage calc

function getPknData() {
    const data = localStorage.getItem(PKN_STORAGE_KEY);
    if (data) {
        return JSON.parse(data);
    }
    return {
        price: '0.0045',
        history: Array(50).fill(0.0045).map(v => v + (Math.random() - 0.5) * 0.0005)
    };
}

function savePknData(data) {
    localStorage.setItem(PKN_STORAGE_KEY, JSON.stringify(data));
}

function startPknSimulation(onUpdate) {
    // Initial Render
    const data = getPknData();
    if(onUpdate) onUpdate(data.price, data.history);

    // Loop
    setInterval(() => {
        const currentData = getPknData();
        let price = parseFloat(currentData.price);
        
        // Random walk
        const change = (Math.random() - 0.5) * (price * 0.05); // +/- 2.5% volatility
        let newPrice = price + change;
        
        // Boundaries
        if (newPrice < MIN_PRICE) newPrice = MIN_PRICE + (Math.random() * 0.0005);
        if (newPrice > MAX_PRICE) newPrice = MAX_PRICE - (Math.random() * 0.0005);
        
        // Update Data
        currentData.price = newPrice.toFixed(4);
        currentData.history.push(newPrice);
        if(currentData.history.length > 50) currentData.history.shift();
        
        savePknData(currentData);
        
        // Callback
        if(onUpdate) onUpdate(currentData.price, currentData.history);
        
    }, SIMULATION_INTERVAL);
}

// Helpers for formatted strings
function getPknChange(currentPrice) {
    const p = parseFloat(currentPrice);
    const diff = p - BASE_PRICE;
    const pct = (diff / BASE_PRICE) * 100;
    return {
        value: diff,
        percent: pct.toFixed(2),
        isPositive: diff >= 0
    };
}
