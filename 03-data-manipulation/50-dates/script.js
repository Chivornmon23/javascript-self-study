// Date objects = Objects that contain values that represent dates and times
//      These date objects can be changed and formatted

// const date = new Date();

// console.log(date);

const now = new Date();
const specific = new Date(2026, 11, 22);
const fromIso = new Date("2026-12-22T23:53:00+07:00");

console.log(now.getFullYear());
console.log(now.getMonth());
console.log(now.getDate());

const formatted = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
}).format(now);

const deadline = new Date("2026-12-31T00:00:00+07:00");
const msLeft = deadline.getTime() - Date.now();
const daysLeft = Math.ceil(msLeft / (1000 * 60 * 60 * 24));

console.log(deadline);
console.log(msLeft);
console.log(daysLeft);

const startDate = new Date("2026-12-22");
const endDate = new Date("2027-04-23");

function daysBetween(start, end){
    const msPerDay = 1000 * 60 * 60 * 24;
    const diffMs = end.getTime() - start.getTime();
    return Math.floor(diffMs / msPerDay);
}

console.log(daysBetween(startDate, endDate));