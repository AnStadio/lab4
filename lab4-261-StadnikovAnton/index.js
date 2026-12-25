const usersListElement = document.getElementById('users-list');

const result = fetch('https://jsonplaceholder.typicode.com/users');

console.log(result);

result.then((data) => {
    return data.json();
}).then((res) => {
    render(res);
}).catch((err) => {
    console.log(err);
})

const render = (usersList) => {
    usersListElement.innerHTML = usersList.map((user) => {
        console.log(user);
        return (
            `   
                <h2>${user.name}</h2>
                <a href='tel:${user.email}'>${user.email}</a>
                <h3>Компания</h3>
                <p>${user.company.name}</p>
                <hr>
            `
        )
    }).join("")
}


const ActivityElement = document.getElementById('activity');

const fetchActivity = async () => {
    console.log('START FETCHING')
    const response = await fetch('https://www.boredapi.com/api/activity');
    const idea = await response.json();
    ActivityElement.innerText = idea.activity
}
fetchActivity();