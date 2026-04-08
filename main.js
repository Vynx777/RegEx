const logs = "ERROR [2026-03-18] User: admin - Connection failed; INFO [2026-03-18] User: guest - Login success; ERROR [2026-03-19] User: root - Disk full;";

const datesRegex = /\d{4}-\d{2}-\d{2}/g;
const dates = logs.match(datesRegex) || [];
console.log("daty:", dates);

const usersRegex = /User:\s(.*?)\s-/g;
const users = [...logs.matchAll(usersRegex)].map(match => match[1]);
console.log("użytkownicy:", users);

const errorMatches = logs.match(/ERROR/g) || [];
const errorCount = errorMatches.length;
console.log("ERROR Count:", errorCount);

const logEntries = logs.split(';').filter(entry => entry.trim() !== '');

const parsedLogs = logEntries.map(entry => {
    const Entry = entry.trim();
    const type = Entry.split(' ')[0];
    
    const userMatch = Entry.match(/User:\s(.*?)\s-/);
    const user = userMatch ? userMatch[1] : "unknownn";
    
    return { type: type, user: user };
});

console.log("Tablica obiektów:");
console.log(parsedLogs);