
const myLibrary = [];

// 1. Book Constructor
function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// 2. Prototype method
Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

// 3. Add book to library
function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

// 4. Add some sample books
addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("Basic Computer Engineering", "Balagurusamy", 280, false);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);


// 5. Select HTML elements
const bookContainer = document.querySelector("#book-container");
const newBookBtn = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");
const bookForm = document.querySelector("#book-form");
const closeDialogBtn = document.querySelector("#close-dialog");


// 6. Display books
function displayBooks() {

    bookContainer.innerHTML = "";

    for (let i = 0; i < myLibrary.length; i++) {

        const book = myLibrary[i];

        const card = document.createElement("div");
        card.classList.add("book-card");

        // Book title
        const title = document.createElement("h2");
        title.textContent = book.title;

        // Author
        const author = document.createElement("p");
        author.textContent = `Author: ${book.author}`;

        // Pages
        const pages = document.createElement("p");
        pages.textContent = `Pages: ${book.pages}`;

        // Read status
        const status = document.createElement("p");
        status.textContent = book.read ? "Read" : "Not read";

        // Toggle button
        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = "Toggle Read";
        toggleBtn.dataset.action = "toggle";
        toggleBtn.dataset.id = book.id;

        // Remove button
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("delete-btn");
        removeBtn.dataset.action = "remove";
        removeBtn.dataset.id = book.id;

        // Append elements
        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(pages);
        card.appendChild(status);
        card.appendChild(toggleBtn);
        card.appendChild(removeBtn);

        // Associate card with book ID
        card.dataset.id = book.id;

        bookContainer.appendChild(card);
    }
}


// 7. Open form
newBookBtn.addEventListener("click", () => {
    bookDialog.showModal();
});


// 8. Close form
closeDialogBtn.addEventListener("click", () => {
    bookDialog.close();
});


// 9. Handle form submission
bookForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = Number(document.querySelector("#pages").value);
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);

    displayBooks();

    bookForm.reset();
    bookDialog.close();
});


// 10. Handle remove and toggle buttons
bookContainer.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) return;

    const bookId = button.dataset.id;
    const action = button.dataset.action;

    const bookIndex = myLibrary.findIndex(
        book => book.id === bookId
    );

    if (bookIndex === -1) return;

    if (action === "remove") {

        myLibrary.splice(bookIndex, 1);

    } else if (action === "toggle") {

        myLibrary[bookIndex].toggleRead();

    }

    displayBooks();
});


// 11. Initial display
displayBooks();
