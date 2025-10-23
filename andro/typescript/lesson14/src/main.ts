import { format } from 'date-fns';
const today = new Date();
const formattedDate = format(today, 'do MMMM yyyy');
console.log(`დღევანდელი თარიღია: ${formattedDate}`);
document.body.innerHTML = `<h1>დღევანდელი თარიღია: ${formattedDate}</h1>`;
