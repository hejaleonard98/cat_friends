# Lesson 12: Final challenges

[← Lesson 11](11-find-new-friends.md) · [Back to the lesson list](../JS_LESSONS.md)

You've learned enough JavaScript to build features on your own now. This lesson works differently from the others: each challenge describes a feature and explains the new things you need, but **you plan and write the code yourself**. The hints get you unstuck, and the full solution, explained, is at the end of each challenge. Try hard before opening it; working it out yourself is where the real learning happens.

**Start from:** [the complete code at the end of Lesson 11](11-find-new-friends.md#part-3-the-finished-code-explained).

The challenges can be done in any order, except that Challenge 3 builds on Challenge 2. Commit after each one.

---

## Challenge 1: Friend stats

**Goal:** the toolbar shows "You're friends with 2 of 5 cats", and it's always up to date.

### What you need to know: `.filter()`

**`filter`** creates a **new array** with only the items that pass a test. Like `find`, it calls your function for every item, and your function answers `true` (keep it) or `false` (leave it out). But `find` stops at the first match and returns *one item*, while `filter` checks every item and returns *an array* of all the matches.

```js
const numbers = [5, 12, 8, 20];
numbers.filter((n) => n > 10)        // [12, 20]

cats.filter((cat) => cat.isFriend)   // an array of only the cats you're friends with
cats.filter((cat) => cat.isFriend).length   // how many there are
```

The original array isn't changed.

<details>
<summary>Hint</summary>

Add an empty `<p class="friendStats"></p>` to the toolbar. Where's the one place in your code that runs every time the data has changed? Update the paragraph there.
</details>

<details>
<summary>Solution, explained</summary>

In `index.html`, inside the toolbar:

```html
<p class="friendStats"></p>
```

In `script.js`, with your other elements:

```js
const friendStats = document.querySelector(".friendStats");
```

At the end of `render()`:

```js
  const friendCount = cats.filter((cat) => cat.isFriend).length;
  friendStats.textContent = `You're friends with ${friendCount} of ${cats.length} cats`;
```

- `render()` is called after *every* change to the data. So putting the update there means it can never be out of date. That's the "change the data, then render" pattern from Lesson 8 paying off again.
- `filter` makes an array of only the friends, and `.length` counts them.
</details>

---

## Challenge 2: Search

**Goal:** a search box in the toolbar. As you type, only cats whose name contains the search text are shown. "pen" shows Penny; "a" shows Fatty, Manuel and every other cat with an "a" in its name. Upper and lower case shouldn't matter.

### What you need to know

**The `input` event** fires on a text field every time its value changes (every keystroke, paste or deletion). You met it in the Lesson 10 practice. The current text is in the field's `value` property.

**String methods for searching:**

```js
"Penny".includes("enn")            // true: the text appears somewhere in the string
"Penny".includes("pen")            // false: case-sensitive!
"Penny".toLowerCase()              // "penny"
"Penny".toLowerCase().includes("pen")   // true
```

To make the search ignore case, turn **both** the name and the search text into lowercase before comparing.

**Don't delete cats by searching!** If you did `cats = cats.filter(...)`, the hidden cats would be gone from the data (and from `localStorage`). Instead, keep the search text in a variable, and only *show* a filtered version. The data stays complete.

<details>
<summary>Hint 1</summary>

You need two new things: a `let searchText = "";` variable (state!), and a function `getVisibleCats()` that returns the cats that should be shown, based on `searchText`. Then `render()` maps over `getVisibleCats()` instead of `cats`.
</details>

<details>
<summary>Hint 2</summary>

In the input listener: update `searchText` from the field's value, then `render()`.
</details>

<details>
<summary>Solution, explained</summary>

In the toolbar in `index.html`:

```html
<input class="searchInput" type="search" placeholder="Search cats..." aria-label="Search cats">
```

(`type="search"` gives you a text field with a little ✕ to clear it. `aria-label` gives it a name for screen readers, since it has no `<label>`.)

In `script.js`:

```js
const searchInput = document.querySelector(".searchInput");
let searchText = "";

function getVisibleCats() {
  const search = searchText.toLowerCase();
  return cats.filter((cat) => cat.name.toLowerCase().includes(search));
}

searchInput.addEventListener("input", () => {
  searchText = searchInput.value.trim();
  render();
});
```

And in `render()`, change the cards line (the lightboxes can stay with all cats):

```js
  articlesSection.innerHTML = getVisibleCats().map(cardHTML).join("");
```

- `searchText` is **state**: it changes over time, and `render()` depends on it, just like it depends on `cats`.
- `getVisibleCats` doesn't change anything. It returns a *new*, filtered array, so `cats` stays complete. When the search is empty, every name "includes" the empty string, so all cats are shown.
- The search box is outside `.articles`, so `render()` doesn't replace it, and you keep typing without losing focus.

**Bonus:** when nothing matches, the page is empty. Show a message instead:

```js
  const visibleCats = getVisibleCats();
  articlesSection.innerHTML = visibleCats.length > 0
    ? visibleCats.map(cardHTML).join("")
    : `<p class="profileText">No cats found 😿</p>`;
```
</details>

---

## Challenge 3: Sort

**Goal:** a dropdown in the toolbar to sort the cards: original order, most friends first, or A–Z by name. It works together with the search.

### What you need to know

**`<select>`** is a dropdown. Each `<option>` has a `value`; the select's `value` is the value of the chosen option. It fires a **`change`** event when the user picks something.

```html
<select class="sortSelect">
    <option value="none">Original order</option>
    <option value="friends">Most friends first</option>
</select>
```

**`.sort()`** sorts an array. To tell it *how* to sort, you give it a **compare function**, which receives two items, `a` and `b`, and returns a number:

- **negative**: `a` should come before `b`,
- **positive**: `b` should come before `a`,
- **0**: it doesn't matter.

```js
// Most friends first: if b has more friends, b - a is positive, so b comes first
cats.sort((a, b) => b.friends - a.friends);

// A to Z: localeCompare compares two strings alphabetically and returns a negative/positive number
cats.sort((a, b) => a.name.localeCompare(b.name));
```

**Watch out: `sort` changes the array it's called on!** If you sorted `cats` itself, the original order would be lost for good (and saved to `localStorage`). Sort a **copy** instead. Conveniently, `filter` (from Challenge 2) already returns a new array, so sorting *its* result is safe. If you ever need a copy of an array otherwise, write `[...cats]` (the `...` "spreads" the items of `cats` into a new array).

<details>
<summary>Hint</summary>

Add a `let sortMode = "none";` state variable, and extend `getVisibleCats()`: after filtering, sort the filtered array depending on `sortMode`.
</details>

<details>
<summary>Solution, explained</summary>

In the toolbar:

```html
<select class="sortSelect" aria-label="Sort cats">
    <option value="none">Original order</option>
    <option value="friends">Most friends first</option>
    <option value="name">A–Z</option>
</select>
```

In `script.js`:

```js
const sortSelect = document.querySelector(".sortSelect");
let sortMode = "none";

function getVisibleCats() {
  const search = searchText.toLowerCase();
  const visible = cats.filter((cat) => cat.name.toLowerCase().includes(search));

  if (sortMode === "friends") {
    visible.sort((a, b) => b.friends - a.friends);
  } else if (sortMode === "name") {
    visible.sort((a, b) => a.name.localeCompare(b.name));
  }

  return visible;
}

sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  render();
});
```

- `filter` returns a new array, `visible`, so sorting it never changes the order of `cats`. When `sortMode` is `"none"`, nothing is sorted, and you get the original order.
- Because sorting happens inside `render()`, the order updates automatically: befriend a cat while sorting by "Most friends", and it may jump up a place.
- Trace `b.friends - a.friends` with Penny (134) and Fatty (12): with `a` = Penny and `b` = Fatty, `12 - 134` is negative, so Penny comes first. Correct: most friends first.
</details>

---

## Challenge 4: Delete a cat

**Goal:** each card gets a small ✕ button in its top-right corner. Clicking it asks "Delete Penny?", and if you confirm, the cat is removed (and stays removed after a refresh).

### What you need to know

**Removing an item from an array with `filter`:** keep every cat *except* the one to delete.

```js
cats.filter((cat) => cat.id !== "penny")   // every cat except Penny, as a new array
```

`filter` returns a **new** array, so you have to put it back into the `cats` variable: `cats = cats.filter(...)`. But `cats` is a `const`, and you can't put a new array in a `const`. Change it to **`let cats = loadCats();`**.

**`confirm(message)`** shows a dialog with OK and Cancel, and returns `true` or `false` (you used it in the Lesson 9 practice).

<details>
<summary>Hint</summary>

Add the button to `cardHTML`, inside `.profileCard`. Your delegated click listener already finds the cat for *any* button in a card, so you only need one more `else if` branch.
</details>

<details>
<summary>Solution, explained</summary>

In `cardHTML`, as the first thing inside `<div class="profileCard">`:

```js
        <button class="deleteButton" aria-label="Delete ${escapeHTML(cat.name)}">✕</button>
```

The button only shows "✕", which means nothing to a screen reader, so `aria-label` gives it a proper name.

CSS:

```css
.profileCard {
    position: relative;
}

.deleteButton {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 1;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, 0.6);
    color: white;
    font-size: 16px;
    cursor: pointer;
}
```

(`position: relative` on the card makes the button's `top`/`right` measured from the card, like the emoji in Lesson 4. `z-index: 1` keeps it above the picture.)

In `script.js`, change `const cats = loadCats();` to:

```js
let cats = loadCats();
```

And add a branch to the delegated click listener:

```js
  } else if (button.classList.contains("deleteButton")) {
    if (!confirm(`Delete ${cat.name}?`)) return;
    cats = cats.filter((c) => c.id !== cat.id);
    saveCats();
    render();
  }
```

- `confirm` returns `false` on Cancel, so `!confirm(...)` is `true`, and `return` stops before anything is deleted.
- `cats.filter(...)` builds a new array without that cat, and `cats = ...` replaces the old array with it. This is why `cats` had to become a `let`.
- Then save and render, as always after changing data.
- `confirm` shows plain text and never interprets HTML, so the name doesn't need escaping here.
</details>

---

## Challenge 5: Dark mode

**Goal:** a 🌙 button in the toolbar switches the page to dark colours, and ☀️ switches back. The choice is remembered. On the first visit, the page follows the computer's own setting (dark or light).

### What you need to know

**CSS variables** (officially *custom properties*) let you define a value once and use it in many places:

```css
body {
    --card-bg: white;            /* define: the name starts with -- */
}
.profileCard {
    background-color: var(--card-bg);   /* use */
}
body.dark {
    --card-bg: #262a31;          /* when body has the class "dark", the variable changes */
}
```

With all your colours in variables, dark mode is just a class on `<body>` that changes the variables. Every rule that uses them updates automatically.

**`document.body`** is the `<body>` element, so `document.body.classList.toggle("dark", isDark)` switches dark mode on or off.

**The computer's setting:** `matchMedia("(prefers-color-scheme: dark)").matches` is `true` when the operating system is set to dark mode. It's the JavaScript version of the CSS `@media (prefers-color-scheme: dark)`.

<details>
<summary>Hint</summary>

Write a function `applyTheme(isDark)` that toggles the class and sets the button's text. At start-up, decide the starting theme: if something is saved in `localStorage`, use that; otherwise use `matchMedia`. On click, flip it, apply it and save it.
</details>

<details>
<summary>Solution, explained</summary>

CSS (at the end of `style.css`):

```css
body {
    --page-bg: white;
    --text: black;
    --card-bg: white;
    --muted: grey;
    background-color: var(--page-bg);
    color: var(--text);
}

body.dark {
    --page-bg: #1b1d22;
    --text: #e8e8e8;
    --card-bg: #262a31;
    --muted: #a0a0a0;
}

.profileCard {
    background-color: var(--card-bg);
}

.fCountText {
    color: var(--muted);
}
```

(These rules come after your earlier `.profileCard` and `.fCountText` rules, so they add to them. Look through your CSS for other colours to put in variables, too.)

In the toolbar in `index.html`:

```html
<button class="themeButton"></button>
```

In `script.js`:

```js
const themeButton = document.querySelector(".themeButton");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
}

// Start-up: a saved choice wins; otherwise follow the computer's setting
const savedTheme = localStorage.getItem("theme");   // "dark", "light" or null
if (savedTheme === null) {
  applyTheme(matchMedia("(prefers-color-scheme: dark)").matches);
} else {
  applyTheme(savedTheme === "dark");
}

themeButton.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
```

- `applyTheme` is the one place that knows how to show a theme, used both at start-up and on click.
- `savedTheme === "dark"` is a comparison, so it gives exactly the boolean `applyTheme` needs.
- On click, `!document.body.classList.contains("dark")` asks "is it dark now?" and flips the answer.
- The theme is saved as a simple string (`"dark"`/`"light"`), so no JSON is needed.
- The button's text describes what clicking will *do*, like your Be Friends / Unfriend button.
</details>

---

## Challenge 6: A better lightbox with `<dialog>`

**Goal:** replace the hash-based lightbox with a `<dialog>` element. Clicking a picture opens it; clicking anywhere or pressing Escape closes it; ← → switch cats. And the page no longer jumps to the top when you close it.

### What you need to know

**`<dialog>`** is an HTML element made for pop-ups. You control it from JavaScript:

```js
dialog.showModal();   // open it on top of everything, and block the rest of the page
dialog.close();       // close it
dialog.open           // true while it's open
```

`showModal()` gives you a lot for free: **Escape closes it automatically**, the keyboard focus moves into the dialog, and you can style the dark background behind it with the CSS pseudo-element **`::backdrop`**.

Instead of one hidden lightbox per cat, you'll have **one** dialog, and swap its picture with JavaScript.

**Pictures as buttons.** Currently each picture is a link (`<a href="#...">`). Clicking it would still change the hash. Make it a `<button>` instead: then it can be focused with Tab and activated with Enter, and your delegated click listener catches it like any other button.

<details>
<summary>Hint 1</summary>

Remember which cat is shown with a `let lightboxIndex` variable (its position in `cats`). Write `openLightbox(index)`, which sets the dialog picture's `src` and `alt` from `cats[index]` and opens the dialog if it isn't open yet.
</details>

<details>
<summary>Hint 2</summary>

Things to remove: the `.lightboxes` div, `lightboxHTML`, the lightbox line in `render()`, the old hash-based keyboard code, and the old `.lightbox` CSS.
</details>

<details>
<summary>Solution, explained</summary>

**HTML:** replace `<div class="lightboxes"></div>` with:

```html
<dialog class="lightboxDialog">
    <img src="" alt="">
</dialog>
```

**In `cardHTML`,** replace the `<a>` around the picture with a button:

```js
        <div class="profilePic">
          <button class="picButton" aria-label="Show a big picture of ${escapeHTML(cat.name)}">
            <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.alt)}">
          </button>
        </div>
```

**CSS:** delete the three `.lightbox` rules, and add:

```css
.picButton {
    display: block;
    width: 100%;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
}

.lightboxDialog {
    padding: 0;
    border: none;
    background: transparent;
}

.lightboxDialog img {
    display: block;
    max-width: 90vw;
    max-height: 90vh;
    border-radius: 12px;
}

.lightboxDialog::backdrop {
    background: rgba(0, 0, 0, 0.85);
}
```

(The button reset removes all the default button styling, so the picture looks exactly as before. Your `button:focus-visible` orange outline still shows when it's focused with the keyboard.)

**JavaScript:** delete `lightboxHTML`, the `lightboxContainer` variable and its line in `render()`, and the whole old `keydown` listener. Then add:

```js
const lightboxDialog = document.querySelector(".lightboxDialog");
const lightboxImage = lightboxDialog.querySelector("img");
let lightboxIndex = 0;

function openLightbox(index) {
  lightboxIndex = index;
  const cat = cats[index];
  lightboxImage.src = cat.image;
  lightboxImage.alt = `Full size picture of ${cat.name}`;
  if (!lightboxDialog.open) {
    lightboxDialog.showModal();
  }
}

// Clicking anywhere in the dialog (the picture or the dark backdrop) closes it
lightboxDialog.addEventListener("click", () => {
  lightboxDialog.close();
});

// Arrow keys while the dialog is open (Escape is handled by the dialog itself)
document.addEventListener("keydown", (event) => {
  if (!lightboxDialog.open) return;

  if (event.key === "ArrowRight") {
    openLightbox((lightboxIndex + 1) % cats.length);
  } else if (event.key === "ArrowLeft") {
    openLightbox((lightboxIndex - 1 + cats.length) % cats.length);
  }
});
```

And a branch in the delegated card listener:

```js
  } else if (button.classList.contains("picButton")) {
    openLightbox(cats.indexOf(cat));
  }
```

- **One dialog for all cats:** `openLightbox` just changes its picture. That's less HTML, and no `lightboxHTML` to keep in sync.
- `lightboxIndex` is state: which cat is showing. The arrow keys use the same wrap-around maths as Lesson 6, but on `cats` directly.
- `cats.indexOf(cat)` finds the position of that cat object in the array.
- Setting `src` and `alt` uses properties, not `innerHTML`, so there's nothing to escape.
- `if (!lightboxDialog.open)` avoids calling `showModal()` on a dialog that's already open (which would throw an error) when the arrow keys switch cats.
- Escape is handled by the browser, and since nothing changes the hash any more, the page doesn't jump.
</details>

---

## Challenge 7: Split the code into modules

**Goal:** `script.js` has grown to over 200 lines. Split it into several files, each with one job.

### What you need to know

**Modules** are JavaScript files that share code with each other explicitly. Everything in a module is private to that file, unless it's **exported**. Other files **import** what they need:

```js
// helpers.js
export function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}
```

```js
// main.js
import { randomItem } from "./helpers.js";

randomItem(["a", "b"]);
```

- `export` in front of a function, `const` or `let` makes it available to other files.
- `import { name1, name2 } from "./file.js";` brings them in. The path starts with `./` (meaning "in the same folder"), and includes `.js`.

**Loading modules:** only the starting file is loaded from the HTML, with `type="module"`:

```html
<script type="module" src="main.js"></script>
```

The browser follows the `import`s and loads the other files itself. Modules always wait for the HTML to be read, like `defer`, so you don't need `defer`.

**Modules don't work from `file://`.** If you open `index.html` by double-clicking it, the browser blocks modules for security reasons (you'll see a CORS error). You need a local web server: in VS Code, install the **Live Server** extension, right-click `index.html`, and choose *Open with Live Server*.

**An imported variable can be read, but not reassigned.** If `state.js` exports `let cats`, another file can use `cats.map(...)`, and even `cats.push(...)`, but it **can't** do `cats = ...`. Only the file that owns a variable can put a new value in it. So code that replaces `cats` (like the delete in Challenge 4) has to be a function in the owning file, which the other files call.

<details>
<summary>Hint: a possible split</summary>

- `data.js`: `defaultCats`, `patEmojis`, `catNames`. Just data, with no code that does anything.
- `state.js`: `cats`, `loadCats`, `saveCats`, `toggleFriend`, `addCat`, `deleteCat`. Everything that changes the data.
- `render.js`: `escapeHTML`, `cardHTML`, `render`. Data → page.
- `main.js`: the event listeners and the actions (`sendHeadpat`, `playMeow`, `findNewFriend`...), and the first `render()`.
</details>

<details>
<summary>Solution, explained</summary>

The full code is mostly your existing functions, moved into files. These are the parts that are new or different.

**`data.js`**: data only.

```js
export const defaultCats = [
  // ...your three cats...
];

export const patEmojis = ["😻", "💕", "✨", "😽"];
export const catNames = ["Mochi", "Biscuit", "Luna", "Tiger", "Pumpkin", "Shadow", "Noodle", "Ziggy"];
```

**`state.js`**: owns `cats`, and is the only file that changes it.

```js
import { defaultCats } from "./data.js";

function loadCats() {
  // ...the same as before...
}

export function saveCats() {
  localStorage.setItem("cats", JSON.stringify(cats));
}

export let cats = loadCats();

export function toggleFriend(cat) {
  cat.isFriend = !cat.isFriend;
  cat.friends += cat.isFriend ? 1 : -1;
  saveCats();
}

export function addCat(newCat) {
  cats.push(newCat);
  saveCats();
}

export function deleteCat(id) {
  cats = cats.filter((cat) => cat.id !== id);   // allowed: this file owns cats
  saveCats();
}
```

Every function that changes the data now also saves it. So the other files can't forget to save.

`loadCats` isn't exported: no other file needs it, so it stays private.

**`render.js`**: turns data into HTML.

```js
import { cats } from "./state.js";

const articlesSection = document.querySelector(".articles");

export function escapeHTML(text) {
  // ...the same as before...
}

function cardHTML(cat) {
  // ...the same as before...
}

export function render() {
  articlesSection.innerHTML = cats.map(cardHTML).join("");
  // ...plus stats, search and sort, if you did those challenges
}
```

Even after `deleteCat` puts a new array in `cats`, `render.js` sees the new one: imports are *live* connections to the original variable, not copies.

**`main.js`**: events and start-up.

```js
import { patEmojis, catNames } from "./data.js";
import { cats, toggleFriend, addCat, deleteCat } from "./state.js";
import { render } from "./render.js";

function randomItem(list) { /* ... */ }
function sendHeadpat(article) { /* ... */ }
function playMeow(cat) { /* ... */ }
async function findNewFriend() {
  // ...the same, but call addCat({ ... }) instead of cats.push + saveCats
  // and keep render() after it
}

// ...all the event listeners, using toggleFriend / addCat / deleteCat
//    (they no longer call saveCats themselves)...

render();
```

**`index.html`**: replace the old script tag with:

```html
<script type="module" src="main.js"></script>
```

Then delete `script.js`, and open the page with Live Server.

Why is this better?
- Each file has one job, so you know where to look: a display bug is in `render.js`, a saving bug in `state.js`.
- The `import` lines show exactly what each file depends on.
- `cats` can only be replaced by `state.js`, so nothing else can accidentally break the data.
</details>

---

## Challenge 8: Your own ideas

No hints or solutions for these. Plan them on paper first: what data do you need? What happens on which event? Then build them step by step, and ask Claude to review your code when you're done.

- **Cat of the day:** a highlighted card at the top, showing a random cat, which only changes once per day. (Look up `new Date()` and `toDateString()` on MDN, and store the day and the chosen id in `localStorage`.)
- **Feeding countdown:** "Fatty's next meal in 4:59", counting down every second. (Look up `setInterval`: it's like `setTimeout`, but it repeats.)
- **Edit a description:** an ✏️ button that turns a cat's description into a textarea, with Save and Cancel buttons.
- **Most patted leaderboard:** count headpats in the data (Lesson 8 practice), and show the top 3 cats with `sort` and `slice(0, 3)`.
- **Undo delete:** after deleting a cat, show "Deleted Penny. Undo?" for 5 seconds.

---

## Where to go next

- **[javascript.info](https://javascript.info/)**: a free, thorough tutorial. Read it from the beginning: you'll recognise everything from these lessons, explained in even more depth, plus much more.
- **[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)**: the reference for every JavaScript feature and browser API. Search "MDN" + anything (for example "MDN array filter").
- **Build another project from scratch**, without lessons: a to-do list, a quiz, a memory card game. That's where you find out what you really know, and it's the best practice there is.
- **After that:** when all of this feels comfortable, you're ready for a framework like **React** or **Vue**. They're built around the exact ideas from Lessons 7 and 8: data, templates, and "change the data, then render". The framework just does the rendering part for you, more efficiently.

[← Back to the lesson list](../JS_LESSONS.md)
