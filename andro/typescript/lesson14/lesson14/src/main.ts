import { format } from 'date-fns';

const today = new Date();

const formattedDate = format(today, 'do MMMM yyyy, HH:mm');

const appElement = document.querySelector<HTMLDivElement>('#app')!;

appElement.innerHTML = `<h1>${formattedDate}</h1>`;