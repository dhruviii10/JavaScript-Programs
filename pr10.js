class Book {
constructor(title, author, price) {
this.title = title;
this.author = author;
this.price = price;
}
}
const book1 = new Book(
"JavaScript Basics",
"John Smith",
450
);
const book2 = new Book(
"Learning Node.js",
"David Miller",
600
);
const book3 = new Book(
"Modern React",
"Sarah Wilson",
550
);
const book4 = new Book(
"HTML and CSS",
"Robert Brown",
350
);

const books = [
book1,
book2,
book3,
book4
];

const {
title,
author,
price
} = books[0];
console.log("First book details:");
console.log(`Title: ${title}`);
console.log(`Author: ${author}`);
console.log(`Price: ₹${price}`);

const calculateTotalPrice = (bookList) => {
return bookList.reduce(
(total, { price }) => total + price,
);
};
const totalPrice = calculateTotalPrice(books);
console.log(`\nTotal price of all books: ₹${totalPrice}`);

const fetchBooks = () => {
return new Promise((resolve) => {
setTimeout(() => {
resolve(books);
}, 3000);
});
};

const displayBooks = async () => {
try {
console.log("\nFetching books from the database...");
const loadedBooks = await fetchBooks();
console.log("Books loaded successfully.\n");
loadedBooks.forEach(({ title, author, price }) => {
console.log(`Title: ${title}`);
console.log(`Author: ${author}`);
console.log(`Price: ₹${price}`);
console.log("----------------------------");
});
} catch (error) {
console.log("Unable to fetch books:", error);
}
};
displayBooks();