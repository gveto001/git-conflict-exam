// ვაექსპორტებთ მარტივ ცვლადს
export const projectName = "ჩემი პირველი მოდულური პროექტი";

// ვაექსპორტებთ ტიპს (type alias)
export type User = {
    name: string;
    age: number;
};

// ვაექსპორტებთ ფუნქციას
export function printUserInfo(user: User): void {
    console.log(`მომხმარებლის სახელია ${user.name} და ის არის ${user.age} წლის.`);
}