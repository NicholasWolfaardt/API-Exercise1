// TODO: Store the API's base URL in a constant
const url = "https://matthew-dean-brown.github.io/lifechoices_api/";
let books = [];

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(url)
  .then((res) => res.json())
  .then(function (res) {
    console.log("Fetched Books: ", res.books);
  });

// TODO: Rewrite the same request as an async function using async/await
async function fetchData() {
  try {
    const res = await (await fetch(url)).json();
    books = res.books;
    console.log("Async Books: ", books);
  } catch (e) {
    console.error(e);
  }
}
// TODO: Wrap your requests in try...catch and log a friendly error message
try {
  await fetchData();
} catch (e) {
  console.error("The request has unfortunately failed, sorry :[");
}

// TODO: Fetch a single book by its id and log its title and year using a template literal
function getBook(id) {
  return books.find((item) => item.id === id);
}
let book = getBook(4);
console.log(`${book.title} (${book.year})`);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function responseOK() {
  try {
    const res = await (await fetch(url)).json();
    books = res.books;
    let id = 999;
    let book = books.find((item) => item.id === id);
    if (!book) {
      throw new Error("Book not found");
    }
  } catch (e) {
    console.error(e);
  }
}
await responseOK();

// TODO: Fetch the authors and the members at the same time using Promise.all()
let authors;
let members;
async function fetchAuthandMem() {
  try {
    const res = await (await fetch(url)).json();
    authors = res.authors;
    members = res.members;
  } catch (e) {
    console.error(e);
  }
  Promise.all([authors, members]).then(([authors, members]) => {
    console.log("Authors: ", authors);
    console.log("Members: ", members);
  });
}
fetchAuthandMem();
