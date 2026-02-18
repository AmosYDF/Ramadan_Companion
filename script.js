const city = "Ilorin"; 
const country = "Nigeria";

async function fetchPrayerTimes() {
    try {
        const response = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=2`);
        const data = await response.json();
        const timings = data.data.timings;
        
        displayPrayers(timings);
        findNextPrayer(timings);
    } catch (error) {
        document.getElementById('next-prayer-name').innerText = "Connection Error";
    }
}

function displayPrayers(timings) {
    const list = document.getElementById('prayer-list');
    const essential = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    list.innerHTML = essential.map(p => `
        <li><strong>${p}</strong> <span>${timings[p]}</span></li>
    `).join('');
}

function findNextPrayer(timings) {
    const now = new Date();
    const currentMins = now.getHours() * 60 + now.getMinutes();
    const essential = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    
    let next = null;
    for (let p of essential) {
        const [h, m] = timings[p].split(':');
        if ((parseInt(h) * 60 + parseInt(m)) > currentMins) {
            next = { name: p, time: timings[p] };
            break;
        }
    }
    next = next || { name: "Fajr", time: timings['Fajr'] };
    document.getElementById('next-prayer-name').innerText = `${next.name} at ${next.time}`;
}

// Local Storage Logic for Fasting
let logs = JSON.parse(localStorage.getItem('fastingLogs')) || [];

function logFast() {
    const val = document.getElementById('day-number').value;
    if (val && !logs.includes(val)) {
        logs.push(val);
        localStorage.setItem('fastingLogs', JSON.stringify(logs));
        renderLogs();
    }
}

function renderLogs() {
    document.getElementById('fast-history').innerHTML = logs
        .sort((a,b) => a-b)
        .map(day => `<li>Day ${day} Completed <span>✨</span></li>`).join('');
}

document.getElementById('current-date').innerText = new Date().toDateString();
fetchPrayerTimes();
renderLogs();