/*Exo1*/
function createPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Promise completed!");
        }, 2000);
    });
}

// Test
createPromise().then(message => console.log(message));


   
/*Exo2*/
function randomPromise() {
    return new Promise((resolve, reject) => {
        if (Math.random() > 0.5) {
            resolve("Operation successful!");
        } else {
            reject("Operation failed!");
        }
    });
}

// Test
randomPromise()
    .then(msg => console.log("✓", msg))
    .catch(err => console.error("✗", err));

/*exo3*/

    function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 1: Preparing ingredients");
            resolve("Ingredients ready");
        }, 1000);
    });
}

function step2(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 2: Cooking");
            resolve("Food cooked");
        }, 1000);
    });
}

function step3(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 3: Plating");
            resolve("Meal ready!");
        }, 1000);
    });
}

// Chain
step1()
    .then(step2)
    .then(step3)
    .then(final => console.log("Final result:", final));

/*exo 4*/

    function loadUsers() {
    return new Promise(resolve => {
        setTimeout(() => resolve(["Alice", "Bob", "Charlie"]), 2000);
    });
}

function loadPosts() {
    return new Promise(resolve => {
        setTimeout(() => resolve(["Post A", "Post B", "Post C"]), 1000);
    });
}

function loadComments() {
    return new Promise(resolve => {
        setTimeout(() => resolve(42), 1500);
    });
}

Promise.all([loadUsers(), loadPosts(), loadComments()])
    .then(([users, posts, comments]) => {
        console.log("Users:", users.join(", "));
        console.log("Posts:", posts);
        console.log("Comments:", comments);
    });
/*exo5*/
document.getElementById("loadPostBtn").addEventListener("click", function() {
    const container = document.getElementById("postContainer");
    container.innerHTML = '<p class="loading">Loading...</p>';

    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(res => res.json())
        .then(post => {
            container.innerHTML = `
                <h3>Title: ${post.title}</h3>
                <p>Body: ${post.body}</p>
            `;
        })
        .catch(() => {
            container.innerHTML = '<p class="error">Failed to load post.</p>';
        });
});

/*exo6*/
document.getElementById("loadUsersBtn").addEventListener("click", function() {
    const container = document.getElementById("usersContainer");
    container.innerHTML = '<p class="loading">Loading users...</p>';

    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
        .then(res => res.json())
        .then(users => {
            container.innerHTML = "";
            users.forEach(user => {
                const card = document.createElement("div");
                card.classList.add("user-card");
                card.innerHTML = `
                    <strong>Name:</strong> ${user.name}<br>
                    <strong>Email:</strong> ${user.email}<br>
                    <strong>Phone:</strong> ${user.phone}
                `;
                container.appendChild(card);
            });
        })
        .catch(() => {
            container.innerHTML = '<p class="error">Failed to load users.</p>';
        });
});

/*exo7*/
document.getElementById("searchPostBtn").addEventListener("click", async function() {
    const id = document.getElementById("postIdInput").value;
    const result = document.getElementById("searchResult");

    if (!id || id < 1 || id > 100) {
        result.innerHTML = '<p class="error">Enter a valid ID (1–100)</p>';
        return;
    }

    result.innerHTML = '<p class="loading">Searching...</p>';

    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        if (!res.ok) throw new Error("Post not found");

        const post = await res.json();

        result.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
    } catch (err) {
        result.innerHTML = `<p class="error">${err.message}</p>`;
    }
});


