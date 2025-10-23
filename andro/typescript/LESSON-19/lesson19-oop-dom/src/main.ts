// main.ts

import QuoteApp from './QuoteApp.ts';



// ვპოულობთ აპლიკაციის მთავარ კონტეინერს

const appElement = document.querySelector<HTMLDivElement>('#app')!;



// ვქმნით ჩვენი აპლიკაციის კლასის ახალ ეგზემპლარს (ობიექტს)

// და გადავცემთ მას მთავარ კონტეინერს.

// ამ მომენტში, QuoteApp-ის constructor ავტომატურად ამუშავდება.

new QuoteApp(appElement);