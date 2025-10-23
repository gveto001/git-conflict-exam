// console.log("--- 1. SWITCH კონსტრუქცია ---");

// let lightColor = "red"; // სცადეთ შეცვალოთ "green"-ზე, "yellow"-ზე ან "blue"-ზე

// switch (lightColor) {
//   case "green":
//     // ეს ბლოკი შესრულდება, თუ lightColor === "green"
//     console.log("შეგიძლიათ მოძრაობა (Go!)");
//     break; // ★★★ break ძალიან მნიშვნელოვანია!

//   case "yellow":
//     // ეს ბლოკი შესრულდება, თუ lightColor === "yellow"
//     console.log("მოემზადეთ გაჩერებისთვის (Caution!)");
//     break;

//   case "red":
//     // ეს ბლოკი შესრულდება, თუ lightColor === "red"
//     console.log("გაჩერდით! (Stop!)");
//     break;

//   default:
//     // ★★★ default ბლოკი იგივეა, რაც if-ის else ბლოკი
//     // ის შესრულდება, თუ არც ერთი ზედა case არ დაკმაყოფილდა
//     console.log("შუქნიშანი გაფუჭებულია.");
//     break;
// }

console.log("--- 2. პრაქტიკული სავარჯიშო: კვირის დღეები ---");

const dayNumber = 3; // სცადეთ შეცვალოთ 1-ზე, 7-ზე, 9-ზე
let dayName: string;

switch (dayNumber) {
  case 1:
    dayName = "ორშაბათი";
    break;
  case 2:
    dayName = "სამშაბათი";
    break;
  case 3:
    dayName = "სამშაბათი"; // ★★★ შეცდომაა, უნდა იყოს "სამშაბათი". შეასწორეთ. (განზრახ შეცდომა, რომ მოსწავლეებმა იპოვონ)
    // ...
  case 7:
    dayName = "კვირა";
    break;
  default:
    dayName = "არასწორი დღე";
    break;
}

// ზემოთ კოდში შეცდომაა. სწორი ვერსია:
// case 3: dayName = "ოთხშაბათი"; break;
// case 4: dayName = "ხუთშაბათი"; break;
// case 5: dayName = "პარასკევი"; break;
// case 6: dayName = "შაბათი"; break;

// (მასწავლებელმა სრული ვერსია უნდა აჩვენოს)
console.log(`დღევანდელი დღეა: ${dayName}`);