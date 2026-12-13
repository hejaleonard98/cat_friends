# Lesson 7: Build the cards from data

[← Lesson 6](06-keyboard.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 8 →](08-one-source-of-truth.md)

**What you'll build:** you'll delete the three copy-pasted `<article>` blocks from `index.html`. Instead, the cats are described as **data** in JavaScript, and a function builds the HTML for each card. Adding a fourth cat will take one small object instead of 30 lines of HTML.

**What you'll learn:** arrays of objects, writing functions with parameters and `return`, multi-line template strings, `.map()`, `.join()`, `innerHTML`, and why the order of your code matters.

**Start from:** [your code at the end of Lesson 6](06-keyboard.md#your-code-at-the-end-of-this-lesson).

> **Commit before you start!** This lesson is a **refactor**: you change how the code is organised, without changing what the page does. When you're done, the page should look and work exactly like before. If something goes wrong halfway, you can compare with your last commit (or go back to it).

---

## Part 1: How it works

### 7.1 Why data?

Look at your `index.html`: the three `<article>` blocks are almost identical. Only a few things differ between them: the picture, the name, the description and the count. The *structure* is the same every time.

That's a sign that the HTML should be **generated** from data:

- The **data** describes *what is different* about each cat: a list of cats, each with a name, a picture, and so on.
- A **template** (a function) describes *what is the same*: the structure of a card.

You then combine them: "for every cat in the data, fill in the template." This is how almost every real website works. Instagram doesn't have an HTML file for every post; it has data (posts) and a template (how a post looks).

Benefits:
- To add a cat, you add data. No HTML to copy.
- To change the card's structure, you change the template once, and every card changes.
- Later, the data can come from anywhere: a form (Lesson 10), the browser's storage (Lesson 9), or the internet (Lesson 11).

### 7.2 Arrays of objects

In Lesson 5 you used one object to describe one thing. For several things of the same kind, put objects in an array:

```js
const cats = [
  { name: "Penny", friends: 134 },
  { name: "Fatty", friends: 12 },
];
```

Every object has the same keys, but different values. You get to them by combining what you know:

```js
cats[0]            // the first object: { name: "Penny", friends: 134 }
cats[0].name       // "Penny"
cats[1].friends    // 12
cats.length        // 2
```

Read `cats[1].friends` from left to right: in `cats`, take item 1 (Fatty's object), then its `friends`.

To add an item at the end of an array, use **`push`**:

```js
cats.push({ name: "Manuel", friends: 40 });
cats.length   // 3
```

When objects get bigger, write each key on its own line, as you'll do in this lesson. Watch the commas: one after each key-value pair, and one after each object's closing `}`.

### 7.3 Writing your own functions, with parameters and `return`

You've written small functions to hand to `addEventListener` and `forEach`, and in the Lesson 4 practice you met `return`. Now you'll write functions that are designed to be *reused*: you give them an input, and they hand back an output.

```js
function greeting(cat) {
  return `Hi, I'm ${cat.name}!`;
}
```

- **`greeting`** is the function's name.
- **`cat`** is its **parameter**: a variable that will hold whatever value the caller passes in.
- **`return`** hands a value back to the caller, and ends the function.

When you call the function, the value inside the parentheses (the **argument**) goes into the parameter:

```js
greeting(cats[0])   // cat is Penny's object → returns "Hi, I'm Penny!"
greeting(cats[1])   // cat is Fatty's object → returns "Hi, I'm Fatty!"
```

The call `greeting(cats[0])` is *replaced by* the returned value, so you can use it anywhere a value fits:

```js
const message = greeting(cats[0]);
console.log(greeting(cats[1]));
```

**A function without `return` gives back `undefined`.** This is one of the most common beginner mistakes: the function builds a value, but forgets to hand it back.

Think of a function as a machine: something goes in (the argument), the machine does its work, and something comes out (the return value). Your card template will be a machine like that: **a cat object goes in, the HTML for its card comes out.**

### 7.4 Multi-line template strings

Template strings (with backticks) can go over several lines. That makes them perfect for writing HTML:

```js
function nameTag(cat) {
  return `
    <div class="tag">
      <h2>${cat.name}</h2>
      <p>${cat.friends} friends</p>
    </div>
  `;
}

nameTag(cats[0])
// "
//     <div class="tag">
//       <h2>Penny</h2>
//       <p>134 friends</p>
//     </div>
//   "
```

The result is just one long **string**, with the values filled in. It looks like HTML, but to JavaScript it's only text. The extra spaces and line breaks don't matter; HTML ignores them.

### 7.5 `.map()`: transform every item

You now have a list of cats, and a function that turns *one* cat into HTML. You need to turn *every* cat into HTML. That's exactly what **`map`** does:

```js
const numbers = [1, 2, 3];
const bigger = numbers.map((n) => n * 10);
// bigger is [10, 20, 30]
```

- `map` calls your function **once for every item**, like `forEach`.
- But it also **collects what your function returns** into a **new array**, in the same order. The new array always has the same length as the old one.
- The original array isn't changed.

(`(n) => n * 10` is a short arrow function. When there are no curly braces after the arrow, the value after it is returned automatically: it's the same as `(n) => { return n * 10; }`.)

More examples:

```js
cats.map((cat) => cat.name)     // ["Penny", "Fatty", "Manuel"]
cats.map((cat) => cat.friends)  // [134, 12, 40]
```

You can also hand `map` a function you've named, without parentheses, just like with `addEventListener`:

```js
cats.map(nameTag)   // [ "<div ...Penny...</div>", "<div ...Fatty...</div>", ... ]
```

`map` will call `nameTag(cat)` for each cat and collect the returned strings.

**`forEach` vs. `map`:** use `forEach` when you want to *do* something for each item (add a listener, print something). Use `map` when you want to *get a new array* from it.

### 7.6 `.join()`: glue an array of strings together

`map` gives you an *array* of HTML strings, but the page needs *one* string. **`join`** glues all the items of an array together into one string, with a separator of your choice between them:

```js
["a", "b", "c"].join("")      // "abc"
["a", "b", "c"].join(", ")    // "a, b, c"
["a", "b", "c"].join()        // "a,b,c" (no argument means a comma)
```

For HTML, join with `""`, so nothing is put between the cards.

### 7.7 `innerHTML`: turn a string into real elements

You know `textContent`, which sets the text of an element. **`innerHTML`** is similar, but the browser **reads the string as HTML** and builds real elements from it:

```js
const section = document.querySelector(".articles");

section.textContent = "<h2>Hello</h2>";   // shows the characters <h2>Hello</h2> on the page
section.innerHTML = "<h2>Hello</h2>";     // creates a real h2 element that says Hello
```

Setting `innerHTML` **replaces everything** that was inside the element. The old children are thrown away, together with any event listeners that were attached to them.

> **Warning:** never put text that a user typed into `innerHTML` without protecting it first. It can be used to inject harmful code into your page. Right now all your data is written by you, so it's safe. Lesson 10 shows the danger and how to protect against it.

### 7.8 The order of your code matters

JavaScript runs your file from top to bottom. A function definition is an exception: it only *registers* the function, and its body runs when the function is *called*.

Your Lesson 3–5 code starts with `document.querySelectorAll(".profileCard")`. After this lesson, the cards don't exist in the HTML any more: they only exist *after* your code has built them. So the order must be:

1. The data.
2. The functions that build HTML.
3. **Call** the function that builds the cards.
4. *Then* your Lesson 3–5 code, which looks for the cards.

If step 4 came before step 3, `querySelectorAll` would find no cards, the forEach would loop zero times, and none of the buttons would work, **with no error message**. That kind of silent problem is the hardest to find, so keep the order in mind.

---

## Part 2: Build it step by step

### Step 1: Create the data

At the **very top** of `script.js`, create the `cats` array. Each cat object gets these keys:

- `id`: a short, unique, lowercase name, used to build the lightbox id (`"penny"` → `"penny-lightbox"`),
- `name`, `image` (the path to the picture), `alt` (the picture's alt text), `description` and `friends` (a **number**, not a string).

Copy the texts from your `index.html` (it hasn't changed yet, so they're still there):

```js
const cats = [
  {
    id: "penny",
    name: "Penny",
    image: "profilePics/Penny.jpeg",
    alt: "Picture of a tortoise patterned cat",
    description: "I'm Penny and i have a very interesting fur pattern. I demand a lot of pats if we become friends. Also I like to sleep and don't recommend anyone bothering me when I sleep.",
    friends: 134,
  },
  {
    id: "fatty",
    name: "Fatty",
    image: "profilePics/Fatty.jpg",
    alt: "Picture of a fat cat",
    description: "A fat cat that likes to eat, come feed me.",
    friends: 12,
  },
  {
    id: "manuel",
    name: "Manuel",
    image: "profilePics/Manuel.jpg",
    alt: "Picture of a maine coon cat",
    description: "I am a gentle giant but never leave me alone. Well you can leave me alone if you want but i will destroy your house.",
    friends: 40,
  },
];
```

The description for Penny contains `I'm`, with an apostrophe. That's fine because the string uses double quotes `"..."`. If it used single quotes, the apostrophe would end the string early.

Check it in the console: `cats[2].name` should give `"Manuel"`.

### Step 2: The card template

Below the data, write a function that takes one cat and returns the HTML of its card. Start by copying one `<article>` from `index.html` into a template string, then replace Penny's details with `${cat.something}`:

```js
function cardHTML(cat) {
  return `
    <article data-id="${cat.id}">
      <div class="profileCard">
        <div class="profilePic">
          <a href="#${cat.id}-lightbox">
            <img src="${cat.image}" alt="${cat.alt}">
          </a>
        </div>
        <div class="profileName">
          <h2 class="nameText">${cat.name}</h2>
        </div>
        <div class="profileDesc">
          <p class="profileText">${cat.description}</p>
        </div>
        <div class="friendCount">
          <p class="fCountText">${cat.friends} Friends</p>
        </div>
        <div class="profileButtons">
          <button class="friendsButton"><span aria-hidden="true">🐈</span> Be Friends</button>
          <button class="patButton"><span aria-hidden="true">😻</span> Send a headpat</button>
          <button class="meowButton"><span aria-hidden="true">🎧</span> Listen to my meow</button>
        </div>
      </div>
    </article>
  `;
}
```

Notes:
- Your HTML had the emojis as codes like `&#128008;`. Here they're written as the emojis themselves; both work.
- `href="#${cat.id}-lightbox"`: the `#` is plain text, and `${cat.id}` is filled in, giving `#penny-lightbox`.
- `data-id="${cat.id}"` is new: it stores the cat's id on the article. You'll need it in Lesson 8.

Test it in the console: `cardHTML(cats[1])` should show Fatty's HTML as a string.

### Step 3: The lightbox template

The same idea, for one lightbox:

```js
function lightboxHTML(cat) {
  return `
    <a href="#" class="lightbox" id="${cat.id}-lightbox">
      <img src="${cat.image}" alt="Full size picture of ${cat.name}">
    </a>
  `;
}
```

### Step 4: The render function

"Rendering" means turning data into what you see on screen. Write a function that fills the page:

```js
const articlesSection = document.querySelector(".articles");
const lightboxContainer = document.querySelector(".lightboxes");

function render() {
  articlesSection.innerHTML = cats.map(cardHTML).join("");
  lightboxContainer.innerHTML = cats.map(lightboxHTML).join("");
}
```

`cats.map(cardHTML).join("")` is a chain, read from left to right:
1. `cats.map(cardHTML)` → an array of three HTML strings.
2. `.join("")` → one big string.
3. That goes into `innerHTML`, and the browser builds the cards.

### Step 5: Empty the HTML

Now edit `index.html`. Delete the three `<article>` blocks (keep the `<section class="articles">` itself, empty), and delete the three lightbox `<a>` elements. Add an empty `div` where the lightboxes will go. Your `<main>` becomes:

```html
<main>
    <section class="articles"></section>
    <div class="lightboxes"></div>
</main>
```

Save and refresh. **The page is empty**, apart from the header. That's expected: nothing has called `render()` yet.

### Step 6: Call render, then the old code

Add `render();` after the `render` function. Your Lesson 3–5 code (the `meowSounds` object, `querySelectorAll` and the whole forEach) and your Lesson 6 keyboard code must come **after** this line. Move them below it if needed. The overall order of your file is now:

```
1. const cats = [...]              (data)
2. const meowSounds = {...}        (more data)
3. const articlesSection, lightboxContainer
4. function cardHTML, lightboxHTML, render
5. render();                       ← builds the cards
6. const cards = ...querySelectorAll; cards.forEach(...)   ← finds the cards
7. const lightboxIds, keyboard listener
```

Save and refresh. The cards are back, and every button should work exactly like before. Check them all, and the lightbox with the keyboard.

### Step 7: Add a fourth cat

Find any cat picture, put it in `profilePics/`, and add a fourth object to the `cats` array. Refresh: a fourth card appears, and its friend and headpat buttons work (they come from the forEach). Only the meow is silent, because the new cat isn't in `meowSounds`, and its lightbox isn't in `lightboxIds` yet. You'll fix that in the practice and in Lesson 8.

---

## Part 3: The finished code, explained

```js
// ========== Data: what is different about each cat ==========
const cats = [
  { id: "penny", name: "Penny", /* ...the rest of Penny... */ friends: 134 },
  { id: "fatty", name: "Fatty", /* ... */ friends: 12 },
  { id: "manuel", name: "Manuel", /* ... */ friends: 40 },
];

const meowSounds = {
  Penny: "sounds/penny.mp3",
  Fatty: "sounds/fatty.mp3",
  Manuel: "sounds/manuel.mp3",
};

// ========== Templates: what is the same for every cat ==========
const articlesSection = document.querySelector(".articles");
const lightboxContainer = document.querySelector(".lightboxes");

// One cat object in → the HTML string for its card out
function cardHTML(cat) {
  return `...the article template from Step 2...`;
}

// One cat object in → the HTML string for its lightbox out
function lightboxHTML(cat) {
  return `...the lightbox template from Step 3...`;
}

// Data → page: build all cards and lightboxes
function render() {
  articlesSection.innerHTML = cats.map(cardHTML).join("");
  lightboxContainer.innerHTML = cats.map(lightboxHTML).join("");
}

render();   // this must happen BEFORE the code below looks for cards

// ========== Your Lesson 3–6 code, unchanged ==========
const cards = document.querySelectorAll(".profileCard");
cards.forEach((card) => { /* ... */ });
// ... the keyboard code ...
```

### What happens inside `render()`

Take `cats.map(cardHTML).join("")` apart:

1. `map` calls `cardHTML(cats[0])`. Inside, `cat` is Penny's object, so the template is filled with Penny's id, picture, name, description and count. The function returns that string.
2. `map` calls `cardHTML(cats[1])`: the same for Fatty.
3. `map` calls `cardHTML(cats[2])`: the same for Manuel.
4. `map` returns the three strings as an array: `[pennyHTML, fattyHTML, manuelHTML]`.
5. `join("")` glues them into one string: `pennyHTML + fattyHTML + manuelHTML`.
6. Assigning to `innerHTML` makes the browser read that string as HTML and build the elements inside `.articles`. Now the DOM looks exactly like it did when the cards were in your HTML file.

After that, `querySelectorAll(".profileCard")` finds the three new cards, and everything works as before.

---

## Common mistakes

**The page shows `undefinedundefinedundefined`.**
`cardHTML` doesn't `return` its string, so `map` collects three `undefined`s. Check that the word `return` comes before the backtick.

**There are commas between the cards on the page.**
You wrote `.join()` without `""`. By default, `join` puts a comma between the items.

**A card shows "undefined" instead of a name or description.**
A typo in a key, either in the data or in the template: `cat.descripton`, or `Name` instead of `name`. Remember: reading a key that doesn't exist gives `undefined`, and the template string turns it into the text "undefined".

**The cards appear, but no buttons work, and there's no error.**
Your Lesson 3–5 code runs *before* `render()`. At that moment there were no cards, so the forEach did nothing. Move `render();` above it.

**`TypeError: Cannot set properties of null (setting 'innerHTML')`**
`querySelector(".articles")` or `querySelector(".lightboxes")` found nothing. Check that the elements exist in `index.html` with exactly those classes.

**`SyntaxError: Unexpected token '{'`** (or similar) in the data.
A comma is missing between two cat objects (after a `}`), or between two key-value pairs.

**The pictures don't show (broken image icons).**
The `image` paths must match your file names exactly, including upper and lower case and the extension: `Penny.jpeg` but `Fatty.jpg`.

---

## Practice

### Practice 1: The lightbox list from the data

`lightboxIds` (Lesson 6) is still typed out by hand, so a fourth cat isn't part of the arrow-key order. Build the array from `cats` instead.

<details>
<summary>Solution, explained</summary>

```js
const lightboxIds = cats.map((cat) => `${cat.id}-lightbox`);
```

`map` turns each cat object into a string: Penny's object becomes `"penny-lightbox"`, and so on. The result is the same array you typed out before, but now it always matches the data. Add a cat, and it's in the arrow-key order automatically.
</details>

### Practice 2: Show each cat's age

Add an `age` key to each cat (just make up some numbers) and show it in the card, under the name, like "3 years old".

<details>
<summary>Solution, explained</summary>

In the data, add a key to each cat, for example `age: 3,`.

In `cardHTML`, under the `h2`:

```js
          <p class="profileText">${cat.age} years old</p>
```

That's all. You changed the template once, and every card got the new line. With the old copy-pasted HTML, you'd have had to edit three places. If you forget the `age` in one cat's data, that card shows "undefined years old". In Lesson 8 you'll learn how to handle values that might be missing.
</details>

### Practice 3: A meow for the new cat

Make the fourth cat's meow work.

<details>
<summary>Solution, explained</summary>

Add the new cat to `meowSounds`, with the exact same name as in its data (and a sound file):

```js
const meowSounds = {
  Penny: "sounds/penny.mp3",
  Fatty: "sounds/fatty.mp3",
  Manuel: "sounds/manuel.mp3",
  Luna: "sounds/penny.mp3",   // reusing a file is fine
};
```

Notice that the cat's information is now spread over two places: `cats` and `meowSounds`. It's easy to forget one. Lesson 8 moves the sound into the cat's own object, so all the information about a cat is in one place.
</details>

---

## Check your understanding

<details>
<summary>1. What does a function return if it has no <code>return</code> statement?</summary>

`undefined`.
</details>

<details>
<summary>2. What's the difference between <code>forEach</code> and <code>map</code>?</summary>

Both call your function once for each item. `map` also collects your function's return values into a new array and gives it back. `forEach` gives back nothing. Use `map` to transform a list into a new list.
</details>

<details>
<summary>3. What is <code>[1, 2, 3].map((n) => n + 1).join("-")</code>?</summary>

`"2-3-4"`. `map` gives `[2, 3, 4]`, and `join("-")` glues the items together with `-` between them.
</details>

<details>
<summary>4. What's the difference between setting <code>textContent</code> and <code>innerHTML</code> to <code>"&lt;b&gt;hi&lt;/b&gt;"</code>?</summary>

`textContent` shows the characters `<b>hi</b>` literally. `innerHTML` creates a real `<b>` element, so you see a bold "hi".
</details>

<details>
<summary>5. Why must <code>render()</code> be called before <code>querySelectorAll(".profileCard")</code>?</summary>

The cards only exist after `render()` has built them. If you search before that, you find nothing, and no buttons get listeners.
</details>

---

## Your code at the end of this lesson

```js
// ========== Data ==========
const cats = [
  {
    id: "penny",
    name: "Penny",
    image: "profilePics/Penny.jpeg",
    alt: "Picture of a tortoise patterned cat",
    description: "I'm Penny and i have a very interesting fur pattern. I demand a lot of pats if we become friends. Also I like to sleep and don't recommend anyone bothering me when I sleep.",
    friends: 134,
  },
  {
    id: "fatty",
    name: "Fatty",
    image: "profilePics/Fatty.jpg",
    alt: "Picture of a fat cat",
    description: "A fat cat that likes to eat, come feed me.",
    friends: 12,
  },
  {
    id: "manuel",
    name: "Manuel",
    image: "profilePics/Manuel.jpg",
    alt: "Picture of a maine coon cat",
    description: "I am a gentle giant but never leave me alone. Well you can leave me alone if you want but i will destroy your house.",
    friends: 40,
  },
];

const meowSounds = {
  Penny: "sounds/penny.mp3",
  Fatty: "sounds/fatty.mp3",
  Manuel: "sounds/manuel.mp3",
};

// ========== Rendering ==========
const articlesSection = document.querySelector(".articles");
const lightboxContainer = document.querySelector(".lightboxes");

function cardHTML(cat) {
  return `
    <article data-id="${cat.id}">
      <div class="profileCard">
        <div class="profilePic">
          <a href="#${cat.id}-lightbox">
            <img src="${cat.image}" alt="${cat.alt}">
          </a>
        </div>
        <div class="profileName">
          <h2 class="nameText">${cat.name}</h2>
        </div>
        <div class="profileDesc">
          <p class="profileText">${cat.description}</p>
        </div>
        <div class="friendCount">
          <p class="fCountText">${cat.friends} Friends</p>
        </div>
        <div class="profileButtons">
          <button class="friendsButton"><span aria-hidden="true">🐈</span> Be Friends</button>
          <button class="patButton"><span aria-hidden="true">😻</span> Send a headpat</button>
          <button class="meowButton"><span aria-hidden="true">🎧</span> Listen to my meow</button>
        </div>
      </div>
    </article>
  `;
}

function lightboxHTML(cat) {
  return `
    <a href="#" class="lightbox" id="${cat.id}-lightbox">
      <img src="${cat.image}" alt="Full size picture of ${cat.name}">
    </a>
  `;
}

function render() {
  articlesSection.innerHTML = cats.map(cardHTML).join("");
  lightboxContainer.innerHTML = cats.map(lightboxHTML).join("");
}

render();

// ========== Buttons (Lessons 3–5) ==========
const cards = document.querySelectorAll(".profileCard");

cards.forEach((card) => {
  // ...exactly the same as at the end of Lesson 5...
});

// ========== Keyboard (Lesson 6) ==========
const lightboxIds = cats.map((cat) => `${cat.id}-lightbox`);

document.addEventListener("keydown", (event) => {
  // ...exactly the same as at the end of Lesson 6...
});
```

And `<main>` in `index.html`:

```html
<main>
    <section class="articles"></section>
    <div class="lightboxes"></div>
</main>
```

Commit: `git add .` then `git commit -m "Lesson 7: cards built from data"`.

[Next: Lesson 8, One source of truth →](08-one-source-of-truth.md)
