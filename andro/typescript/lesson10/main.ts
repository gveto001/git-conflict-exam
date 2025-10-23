type User = {
    id: number;
    name: string;
    email: string;
};

const userscontainer = document.querySelector('#users-container') as HTMLDivElement;
const loadingMessage = document.querySelector('#loading-message') as HTMLParagraphElement;

async function fetchUsers() {
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`HTTP შეცდომა: ${response.status}`);
        }

        const users: User[] = await response.json();
        displayUsers(users);

    }catch (error) {
        userscontainer.innerText = "მონაცემების ჩტვირთვისას მოხდა შეცდომა";
        console.error(error);
    } finally{
        loadingMessage.style.display = 'none'
    }
}

function displayUsers(users:User[]){
    const html = users.map(user =>`
        <div style="border: 1px solid black; padding: 10px; margin-bottom:5px;">
        <h2>${user.name}</h2>
        <p>Email: ${user.email}</p>
        </div> `
    ).join('');

    userscontainer.innerHTML = html;
}
fetchUsers();
