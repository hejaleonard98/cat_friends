# Lesson 1: Make a button respond

[← Lesson 0](00-how-javascript-works.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 2 →](02-count-and-toggle.md)

**What you'll build:** clicking Penny's **Be Friends** button changes its text to "✓ Friends" and her count to "135 Friends".

**What you'll learn:** how to connect a script, `console.log`, variables with `const`, finding elements with `querySelector`, functions, events, and `textContent`.

---

## Part 1: How it works

### 1.1 Connecting the script to the page

The browser only runs JavaScript that your HTML tells it about. That's what this line in your `<head>` does:

```html
<script src="script.js" defer></script>
```

- **`<script>`** is the HTML tag for JavaScript.
- **`src="script.js"`** says where the code is, just like `src` on an `<img>` says where the picture is. The path is relative to `index.html`, so `script.js` has to be in the same folder.
- **`defer`** controls *when* the script runs. This one matters a lot.

**Why `defer`?** The browser reads your HTML from top to bottom. Normally, when it reaches a `<script>` tag, it stops reading the HTML, runs the script, and only then carries on. Your script tag is in the `<head>`, which comes *before* the `<body>`. So without `defer`, your script would run before the browser has even seen your buttons. They wouldn't exist in the DOM yet, and your code wouldn't be able to find them.

`defer` means: "download this script now, but wait to run it until the whole HTML has been read." By the time your code runs, every element is in the DOM.

> You may see older websites put the `<script>` tag at the very end of `<body>` instead. That works for the same reason: by then, all the HTML above it has been read. `defer` in the `<head>` is the modern way.

### 1.2 `console.log`: printing to the console

```js
console.log("Hello from script.js!");
```

- **`console`** is an object that the browser gives you. It represents the DevTools console.
- **`.log`** is a function that belongs to `console`. Its job is to print whatever you give it.
- **`( ... )`**: the parentheses *run* (or *call*) the function.
- **`"Hello from script.js!"`** is the **argument**: the value you hand to the function to work with. Here it's a string.
- **`;`** ends the statement.

You can give `console.log` several values, separated by commas. It prints them all on one line:

```js
console.log("The answer is", 42);   // The answer is 42
```

`console.log` doesn't change anything on the page. It's only for you, the programmer, to see what's going on inside your code. Use it a lot.

### 1.3 Variables: giving a value a name

```js
const button = document.querySelector(".friendsButton");
```

A **variable** is a name that you attach to a value, so you can use the value again later. Think of it as a labelled box: the label is the name, and the value goes in the box.

- **`const`** creates a new variable. (*const* is short for *constant*: once something is in the box, you can't swap it for something else. Lesson 2 introduces `let`, for boxes whose contents change.)
- **`button`** is the name you chose. You'll use this name to refer to the value from now on.
- **`=`** means "put the value on the right into the box on the left". It does **not** mean "is equal to" like in maths. Read it as "button *gets* ...".
- **Everything to the right of `=`** is worked out first, and the result goes into the box.

**Rules for names:** they can contain letters, digits, `_` and `$`, but can't start with a digit and can't contain spaces or dashes. By convention, JavaScript names are written in **camelCase**: start lowercase, and start every following word with a capital letter: `friendCount`, `isFriend`, `patButton`. (That's the same style you already used for your CSS class names, like `profileCard`.) Choose names that say what the value is. `button` is fine for now; `x` would be a bad name.

If you try to put a new value into a `const`, you get an error:

```js
const cat = "Penny";
cat = "Fatty";   // TypeError: Assignment to constant variable.
```

### 1.4 `document.querySelector`: finding an element

```js
document.querySelector(".friendsButton")
```

- **`document`** is the top of the DOM tree: the whole page.
- **`.querySelector`** is a function that belongs to `document`. It searches the page for an element.
- **`".friendsButton"`** is the argument: a **CSS selector**, as a string. It's exactly the same kind of selector you write in `style.css`. So all of these work:

  ```js
  document.querySelector("h1")                     // the first <h1>
  document.querySelector(".nameText")              // the first element with class="nameText"
  document.querySelector("#penny-lightbox")        // the element with id="penny-lightbox"
  document.querySelector(".profileCard .nameText") // the first .nameText inside a .profileCard
  ```

- **What you get back:** the **first** element on the page that matches, searching from top to bottom. Your page has three `.friendsButton`s, and Penny's card comes first, so you get Penny's button. If *nothing* matches, you get **`null`**, which means "nothing found".

The value you get back is not text: it's the actual element object from the DOM tree. When you `console.log` it, the console shows it like HTML. Hover over it in the console, and the button lights up on the page.

### 1.5 Elements are objects with properties and methods

Every element object comes with lots of built-in values and abilities:

- **Properties** are values that belong to the element. You read them with a dot: `button.textContent` (its text), `button.className` (its classes), `button.id`.
- **Methods** are functions that belong to the element, which you run with a dot and parentheses: `button.addEventListener(...)`, `button.remove()`, `button.focus()`.

Try this in the console (after your page has loaded):

```js
const b = document.querySelector(".friendsButton");
b.textContent      // "🐈 Be Friends" (the text of the emoji span is included)
b.className        // "friendsButton"
```

### 1.6 Functions: code that waits to be run

A **function** is a block of code with a name that doesn't run when JavaScript first reads it. It runs only when it is **called**. Here's a function you write yourself:

```js
function sayMeow() {
  console.log("Meow!");
}
```

- **`function`** says "I'm defining a function."
- **`sayMeow`** is its name.
- **`()`** is where the function's inputs would go. This one doesn't need any.
- **`{ ... }`** is the **body**: the code that runs when the function is called.

Reading this code prints nothing. JavaScript only notes that the function exists. To run it, you **call** it, with its name and parentheses:

```js
sayMeow();   // Meow!
sayMeow();   // Meow!  (you can call it as many times as you like)
```

Two things to notice:

1. **`sayMeow`** (no parentheses) is *the function itself*, like a recipe. **`sayMeow()`** (with parentheses) *runs* it, like cooking the recipe.
2. Functions are values, just like numbers and strings. You can store them in variables and **hand them to other functions**. That's how events work.

A function doesn't need a name. You can write `function () { ... }` directly where a function value is needed. This is called an **anonymous function**.

### 1.7 Events and `addEventListener`

Whenever something happens on the page (a click, a key press, the mouse moving over something), the browser creates an **event**. Events have types such as `"click"`, `"keydown"`, `"mouseover"` and `"submit"`.

**`addEventListener`** asks the browser to call your function whenever a certain event happens on a certain element:

```js
button.addEventListener("click", function () {
  console.log("Be Friends was clicked!");
});
```

Read it as: "**button**, please **listen** for **clicks**, and when one happens, run **this function**."

- **`button.`**: the element to listen on.
- **`"click"`**: the first argument, the event type (a string).
- **`function () { ... }`**: the second argument, the anonymous function that runs on every click. A function that you hand over to be called later is called a **callback**. When it reacts to an event, it's also called an **event handler**.

Look at how the brackets close at the end: **`});`**

- `}` closes the function's body,
- `)` closes the parentheses of `addEventListener(`,
- `;` ends the statement.

The most important thing to understand: **your function does not run when the script runs.** `addEventListener` only registers it: it hands the function to the browser, and the browser keeps it. Then your script carries on to the end. Later, every time someone clicks the button, the browser calls your function. That could be zero times, or a hundred.

### 1.8 `textContent`: reading and changing text

`textContent` is a property that holds all the text inside an element.

- **Reading:** `button.textContent` gives you the text as a string.
- **Writing:** `button.textContent = "✓ Friends";` replaces **everything** inside the element with that text. If the element contained other elements (your button contains a `<span>` with the emoji), they are removed too.

The page updates instantly when you change it.

---

## Part 2: Build it step by step

### Step 1: Connect the script

You've already done this: `script.js` exists, and `index.html` has `<script src="script.js" defer></script>` in its `<head>`.

### Step 2: Your first code

You already have this in `script.js`:

```js
console.log("Hello from script.js!");

const button = document.querySelector(".friendsButton");
console.log(button);

button.addEventListener("click", function () {
  console.log("Be Friends was clicked!");
});
```

With Part 1, you can now read every line:

1. Print a greeting, so you know the script is connected.
2. Find the first `.friendsButton` on the page (Penny's) and store it in a variable called `button`.
3. Print the button, so you can check that it was found (if you see `null`, it wasn't).
4. Ask the browser to run a function every time that button is clicked. The function prints a message.

Refresh and click Penny's **Be Friends** button. Each click prints the message again. (If the same message repeats, the console may group them and show a small number next to it instead.)

### Step 3: Change the button's text when it's clicked

Inside the function, add a line that sets the button's text. The `console.log` can stay; it's useful for checking that the click happened.

```js
button.addEventListener("click", function () {
  console.log("Be Friends was clicked!");
  button.textContent = "✓ Friends";
});
```

Save, refresh, click. The button now says "✓ Friends".

**Why does this line go inside the function?** Because you want it to happen *when the button is clicked*. Try moving it outside, under the `addEventListener` (at the end of the file), and refresh: the button says "✓ Friends" straight away, before you click anything. Code outside the function runs while the page loads; code inside runs on click. Move it back inside.

### Step 4: Change the friend count

First you need the count paragraph. Its class is `fCountText`. Penny's is the first on the page, so `querySelector` will find hers. Add this near the top, under the `button` line:

```js
const countText = document.querySelector(".fCountText");
```

Then, inside the click function, change its text:

```js
countText.textContent = "135 Friends";
```

Save, refresh, click. Both the button and the count change.

---

## Part 3: The finished code, explained

```js
// Find Penny's elements (she's first on the page, so querySelector finds hers)
const button = document.querySelector(".friendsButton");
const countText = document.querySelector(".fCountText");

// When the button is clicked, update the button and the count
button.addEventListener("click", function () {
  button.textContent = "✓ Friends";
  countText.textContent = "135 Friends";
});
```

(You can remove the earlier `console.log` lines now, or keep them. They don't hurt.)

### What happens, in order

**When the page loads:**

1. The browser reads `index.html` and builds the DOM tree.
2. Because of `defer`, it then runs `script.js` from top to bottom.
3. Line 2: it searches for the first `.friendsButton`, finds Penny's button, and stores it in `button`.
4. Line 3: it searches for the first `.fCountText`, finds Penny's count, and stores it in `countText`.
5. Line 6: it hands your function to the browser and says "call this when `button` is clicked". **The function doesn't run now.**
6. The script reaches the end. The page sits and waits.

**When you click Penny's Be Friends button:**

7. The browser notices a click on that button and calls your function.
8. The button's text becomes "✓ Friends".
9. The count's text becomes "135 Friends".
10. The function ends. The browser redraws the page, and you see the change.

**When you click it again:** steps 7–10 happen again. The text is set to the same values, so nothing visibly changes. Lesson 2 makes the button toggle.

---

## Common mistakes

**`Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`**
`querySelector` found nothing, so `button` is `null`, and `null` has no `addEventListener`. Possible causes:
- A typo in the selector. `".friendsbutton"` (lowercase b) doesn't match `class="friendsButton"`; selectors are case-sensitive.
- A missing dot. `"friendsButton"` without the dot looks for a `<friendsButton>` *tag*, not a class.
- `defer` is missing from the script tag, so the script ran before the buttons existed.

**Nothing happens, and there's no error in the console.**
- Did "Hello from script.js!" appear? If not, the script isn't connected. Check the `src` path and that the file is called exactly `script.js`.
- Did you save the file and refresh the page?

**`Uncaught SyntaxError: missing ) after argument list`** or **`Unexpected end of input`**
A bracket is missing. The end of the `addEventListener` must be `});`. Check that every `(` and `{` has a partner.

**The text changes as soon as the page loads, without clicking.**
The line is outside the function. It must be between the `{` and `}` of the function.

**You wrote `button.addEventListener("click", sayMeow())` with your own named function, and it runs immediately (once) and then never on click.**
`sayMeow()` with parentheses *calls* the function right away, and hands its *result* to `addEventListener` instead of the function itself. Write `button.addEventListener("click", sayMeow)`, without parentheses: you hand over the recipe, and the browser cooks it when the click happens.

---

## Practice

Try these yourself first. The solutions are explained underneath.

### Practice 1: Change the page title on click

When you click the big "Cat Friends" heading, it changes to "Cat Friends 🐾".

<details>
<summary>Solution, explained</summary>

```js
const pageTitle = document.querySelector(".pageTitle");

pageTitle.addEventListener("click", function () {
  pageTitle.textContent = "Cat Friends 🐾";
});
```

- The heading has the class `pageTitle`, so `".pageTitle"` finds it. (`"h1"` would work too, since there's only one.)
- Any element can listen for clicks, not just buttons. But for things that do something important, a `<button>` is better: you can reach it with the keyboard (Tab), and screen readers announce it as a button.
</details>

### Practice 2: Log Penny's name when you send her a headpat

When Penny's **Send a headpat** button is clicked, print "You patted Penny!" in the console.

<details>
<summary>Solution, explained</summary>

```js
const patButton = document.querySelector(".patButton");

patButton.addEventListener("click", function () {
  console.log("You patted Penny!");
});
```

It's the same pattern as the friend button: find the element, then add a click listener. You'll use this pattern in almost every lesson.
</details>

### Practice 3: Change the description from another button

When Penny's **Listen to my meow** button is clicked, change her description to "MEOW!!!".

<details>
<summary>Solution, explained</summary>

```js
const meowButton = document.querySelector(".meowButton");
const description = document.querySelector(".profileText");

meowButton.addEventListener("click", function () {
  description.textContent = "MEOW!!!";
});
```

The element you listen on (the button) and the element you change (the description) don't have to be the same. The function can change anything on the page.
</details>

---

## Check your understanding

<details>
<summary>1. What does <code>querySelector</code> give you if nothing on the page matches?</summary>

`null`. Using `null` as if it were an element (for example, `null.addEventListener`) causes the "Cannot read properties of null" error.
</details>

<details>
<summary>2. Your page has three elements with class <code>nameText</code>. Which one does <code>document.querySelector(".nameText")</code> return?</summary>

The first one in the page, from top to bottom: Penny's.
</details>

<details>
<summary>3. When does the code inside the function passed to <code>addEventListener</code> run?</summary>

Only when the event happens, every time it happens. It does not run when the script first runs.
</details>

<details>
<summary>4. What's the difference between <code>sayMeow</code> and <code>sayMeow()</code>?</summary>

`sayMeow` is the function itself (a value you can hand to something else). `sayMeow()` runs the function now.
</details>

<details>
<summary>5. Why do you need <code>defer</code> on the script tag?</summary>

Without it, the script runs as soon as the browser reaches the tag in the `<head>`, before the body's elements exist in the DOM. Then `querySelector` finds nothing.
</details>

---

## Your code at the end of this lesson

```js
const button = document.querySelector(".friendsButton");
const countText = document.querySelector(".fCountText");

button.addEventListener("click", function () {
  button.textContent = "✓ Friends";
  countText.textContent = "135 Friends";
});
```

(Plus any practice code you wrote. You can keep it or delete it.)

Commit your work: `git add .` then `git commit -m "Lesson 1: first click handler"`.

[Next: Lesson 2, Count friends and toggle →](02-count-and-toggle.md)
