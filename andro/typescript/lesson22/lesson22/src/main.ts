//შედარების ოპერატორები
console.log("--- შედარების ოპერატორები ---")
let age = 25;
let requiredAge = 18;

//მეტია ან ნაკლებია
console.log(`25 > 18 არის: ${age > requiredAge}`);

//მეტია ან ტოლია და ნაკლებია ან ტოლია
console.log(`25 >= 25 არის: ${age >= 25}`);//true
console.log(`25 <= 18 არს: ${age < requiredAge}`);//false

//მკაცრი ტოლობა(===) - ყოველთვის გამოიყენეთ ეს
console.log(`5 === "5" არს: ${5 === "5"}`);
console.log(`5 === 5 არს: ${5 === 5}`);

//მკაცრი უტოლობა (!==)
console.log(`5 !== "5" არს: ${5 !== "5"}`);
console.log(`5 !== 5 არს: ${5 !== 5}`);

//ლოგიკური ოპერატორები
console.log("ლოგიკური ოპერატორები");
let isUserLoggedIn = true;
let userHasSubscription  = false;
let userAgeForGame = 16;

// && (and - და)
let canPlayOnline = isUserLoggedIn && userAgeForGame >=18;
console.log(`შეუძლია ონლაინ თამაში: ${canPlayOnline}`);

// || (OR -ან)
let canViewContent = isUserLoggedIn || userHasSubscription;//true || false -> true
console.log(`შეუძლია კონტენტის ნახვა: ${canViewContent}`)
 
//! NOT - არა
let isGuest = !isUserLoggedIn;//! true ->false
console.log(`არის სტუმარი: ${isGuest}`);
