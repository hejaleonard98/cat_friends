# Lesson 9: Remember friendships

[← Lesson 8](08-one-source-of-truth.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 10 →](10-add-your-own-cats.md)

**What you'll build:** befriend Penny, refresh the page (or close the browser and come back tomorrow), and she's still your friend. A **Reset** button puts everything back to the start.

**What you'll learn:** `localStorage`, `null`, JSON with `JSON.stringify` and `JSON.parse`, and handling errors with `try`/`catch`.

**Start from:** [your code at the end of Lesson 8](08-one-source-of-truth.md#part-3-the-finished-code-explained).

---

## Part 1: How it works

### 9.1 Why everything is forgotten on refresh

Remember Lesson 0: when you refresh, the browser throws away the DOM *and all your JavaScript variables*, then builds everything again from your files. Your `cats` array is recreated from the code, with `isFriend: false` for everyone.

To remember something, you need to **save it somewhere that survives a refresh**, and **load it back** when the page starts.

### 9.2 `localStorage`: the browser's notebook for your page

Every browser gives each website a small storage area called **`localStorage`**. What you put there stays, even after a refresh, closing the tab, or restarting the computer. It's stored on the user's computer, in their browser, so every visitor has their own, and other websites can't read yours.

It works like a set of labelled drawers. Each drawer has a name (the **key**) and holds one string (the **value**):

```js
localStorage.setItem("favouriteCat", "Penny");   // put "Penny" in the drawer "favouriteCat"
localStorage.getItem("favouriteCat");            // "Penny"
localStorage.removeItem("favouriteCat");         // empty the drawer
localStorage.getItem("favouriteCat");            // null
```

- **`setItem(key, value)`** saves a value under a key. If the key already has a value, it's replaced.
- **`getItem(key)`** reads it back.
- **`removeItem(key)`** deletes it.
- Reading a key that has never been saved gives **`null`**: "there's deliberately nothing here". (`null` is similar to `undefined`, but it's what APIs like `getItem` use to say "I looked, and there's nothing".)

Try these lines in the console, then refresh the page and run `localStorage.getItem("favouriteCat")` again. It's still there.

**See it in DevTools:** open the **Application** tab (in Firefox: **Storage**), then **Local Storage** in the left column, and click your page's address. You see all your keys and values, and you can edit or delete them by hand.

### 9.3 The catch: only strings

`localStorage` can only store **strings**. Watch what happens with anything else:

```js
localStorage.setItem("test", { name: "Penny" });
localStorage.getItem("test");    // "[object Object]"
```

When JavaScript is forced to turn an object into a string, it produces the useless text `"[object Object]"`. Your data is lost. So you need a proper way to turn your `cats` array into a string, and back again.

### 9.4 JSON: objects as text

**JSON** (JavaScript Object Notation, pronounced "Jason") is a text format for data. It looks almost exactly like JavaScript objects and arrays. It's the most common data format on the web: when you use an online API in Lesson 11, the data will arrive as JSON.

Two built-in functions convert between real objects and JSON text:

```js
const penny = { name: "Penny", friends: 134, isFriend: true };

const text = JSON.stringify(penny);
// text is the STRING: '{"name":"Penny","friends":134,"isFriend":true}'

const copy = JSON.parse(text);
// copy is a real object again
copy.friends     // 134 (a real number again, not "134")
copy.isFriend    // true (a real boolean)
```

- **`JSON.stringify(value)`** turns an object or array (with everything inside it) into a JSON string. "Stringify" = make into a string.
- **`JSON.parse(text)`** reads a JSON string and builds the objects and arrays again. "Parse" = read and understand.

JSON is a bit stricter than JavaScript: keys must be in double quotes, strings must use double quotes, and there must be no trailing commas. You don't need to worry about that, because `JSON.stringify` writes it correctly for you.

So saving and loading the cats becomes:

```js
localStorage.setItem("cats", JSON.stringify(cats));      // save: array → text → storage
const cats = JSON.parse(localStorage.getItem("cats"));   // load: storage → text → array
```

### 9.5 `try` / `catch`: when things can go wrong

Some operations can fail even when your code is correct. `JSON.parse` fails if the text isn't valid JSON, for example if someone edited it by hand in DevTools and made a typo:

```js
JSON.parse("this is not JSON");
// SyntaxError: Unexpected token 'h', "this is not JSON" is not valid JSON
```

Normally, an error **stops your script**. Everything after it doesn't run, so your page would be empty. For operations that might fail, you can **catch** the error instead and decide what to do:

```js
try {
  const data = JSON.parse("this is not JSON");
  console.log("This line is skipped");
} catch (error) {
  console.warn("That didn't work:", error);
}
console.log("The script carries on");
```

- The code in **`try { }`** runs normally.
- If anything in it throws an error, JavaScript **immediately jumps** to **`catch`**. The rest of the `try` block is skipped. The error object is put in the `catch`'s parameter (here `error`), so you can look at it.
- If nothing fails, the `catch` block is skipped completely.
- Either way, the script carries on after the whole `try`/`catch`.

`console.warn` is like `console.log`, but prints in yellow, as a warning.

### 9.6 Defaults: what if nothing is saved yet?

The very first time someone opens the page, nothing has been saved, and `getItem("cats")` returns `null`. In that case you use the cats written in your code: the **defaults**. So loading becomes a decision:

- Something is saved, and it can be read → use it.
- Nothing is saved, or it's broken → use the defaults.

That's a perfect job for a small function that *returns* the right array.

---

## Part 2: Build it step by step

### Step 1: Rename the data to `defaultCats`

At the top of `script.js`, rename `const cats = [` to:

```js
const defaultCats = [
```

Your other code still uses `cats`. You'll create it again in Step 3, from either the saved data or these defaults.

### Step 2: The load function

Below `defaultCats`:

```js
function loadCats() {
  try {
    const saved = localStorage.getItem("cats");
    if (saved !== null) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.warn("Could not load the saved cats, using the defaults instead.", error);
  }
  return defaultCats;
}
```

Follow the three possible paths:

| Situation | What happens | Result |
|---|---|---|
| First visit, nothing saved | `saved` is `null`, so the `if` is skipped. The `try` ends normally. | `return defaultCats` |
| Something valid is saved | `JSON.parse` turns it into an array, and `return` hands it back immediately (the function ends here). | The saved cats |
| Something broken is saved | `JSON.parse` throws an error, JavaScript jumps into `catch` and prints the warning. | `return defaultCats` |

### Step 3: Create `cats` from the load function

Right below `loadCats`:

```js
const cats = loadCats();
```

The rest of your code uses `cats` as before, and doesn't care where the data came from.

### Step 4: The save function

```js
function saveCats() {
  localStorage.setItem("cats", JSON.stringify(cats));
}
```

The key `"cats"` must be exactly the same as in `loadCats`.

### Step 5: Save whenever the data changes

The data only changes in one place so far: the friend branch of your click handler. Save right after changing it:

```js
  if (button.classList.contains("friendsButton")) {
    toggleFriend(cat);
    saveCats();
    render();
    // ...
```

Test it: befriend Penny, refresh. She should still be your friend, with 135 friends. Look in DevTools → Application → Local Storage to see the saved JSON.

(If you did the Lesson 8 practice "Unfriend all" or the headpat counter, those change the data too, so call `saveCats()` there as well.)

### Step 6: A reset button

Now that the data is saved, you need a way to start over. In `index.html`, add a toolbar inside `<main>`, before the `.articles` section. (You'll add more buttons to it in later lessons.)

```html
<div class="toolbar">
    <button class="resetButton">↺ Reset</button>
</div>
```

Some CSS for it, at the end of `style.css` (change it however you like):

```css
.toolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 16px;
}

.toolbar button {
    font-family: "PT Serif", "serif";
    font-size: 16px;
    padding: 8px 16px;
    border: none;
    border-radius: 12px;
    background-color: rgb(20, 118, 193);
    color: aliceblue;
    cursor: pointer;
}
```

And in `script.js`:

```js
const resetButton = document.querySelector(".resetButton");

resetButton.addEventListener("click", () => {
  localStorage.removeItem("cats");
  location.reload();
});
```

- `removeItem` deletes the saved data.
- `location.reload()` refreshes the page, just like pressing F5. On the fresh start, `loadCats` finds nothing saved, and uses the defaults.

---

## Part 3: The finished code, explained

These are the changes to `script.js` compared to Lesson 8:

```js
// ================= Data =================
// The starting cats, used when nothing has been saved yet
const defaultCats = [
  // ...the same three cats as before...
];

// Load the saved cats, or fall back to the defaults
function loadCats() {
  try {
    const saved = localStorage.getItem("cats");   // a JSON string, or null
    if (saved !== null) {
      return JSON.parse(saved);                   // JSON string → array of objects
    }
  } catch (error) {
    // The saved text was broken: don't crash the page, use the defaults
    console.warn("Could not load the saved cats, using the defaults instead.", error);
  }
  return defaultCats;
}

// Save the current cats (array of objects → JSON string → localStorage)
function saveCats() {
  localStorage.setItem("cats", JSON.stringify(cats));
}

const cats = loadCats();

// ...everything else as in Lesson 8, with saveCats() in the friend branch:
//   toggleFriend(cat);
//   saveCats();
//   render();

// ================= Reset =================
const resetButton = document.querySelector(".resetButton");

resetButton.addEventListener("click", () => {
  localStorage.removeItem("cats");
  location.reload();
});
```

### What happens, in order

**First visit:**
1. `loadCats()` runs: nothing is saved, so it returns `defaultCats`.
2. `render()` shows the cats. Nobody is a friend.

**You befriend Penny:**
3. `toggleFriend` changes Penny's object in `cats`.
4. `saveCats()` turns the whole `cats` array into a JSON string and stores it under `"cats"`.
5. `render()` shows the change.

**You refresh the page:**
6. All the variables are gone; the script starts again from the top.
7. `loadCats()` finds the saved string, `JSON.parse` turns it back into an array (with Penny's `isFriend: true` and `friends: 135`), and returns it.
8. `render()` shows Penny as your friend. 🎉

**You click Reset:**
9. The saved data is removed, and the page reloads. `loadCats()` finds nothing, so you're back to the defaults.

---

## Common mistakes

**After a refresh, everything is forgotten.**
- Is `saveCats()` actually called? Put a `console.log("saving")` in it to check.
- Do the keys match? `setItem("cats", ...)` and `getItem("cats")` must use the exact same string.

**The saved value in DevTools is `[object Object]`.**
You stored the array directly: `setItem("cats", cats)`. Use `JSON.stringify(cats)`.

**`TypeError: Cannot read properties of undefined` (or similar) right after loading.**
You saved before converting with `JSON.stringify` at some point, so broken data is stored. Click Reset (or delete the key in DevTools) and try again.

**You changed a description in `defaultCats`, but the page still shows the old one.**
That's expected! Once something is saved, the saved copy wins, and the defaults are only used when nothing is saved. Click Reset to see your new defaults.

**`TypeError: Assignment to constant variable` in `loadCats`.**
You wrote something like `cats = JSON.parse(...)` inside the function. `loadCats` doesn't change `cats`; it *returns* an array, and `const cats = loadCats();` stores it.

---

## Practice

### Practice 1: "Are you sure?"

Before resetting, ask the user to confirm.

<details>
<summary>Solution, explained</summary>

```js
resetButton.addEventListener("click", () => {
  if (!confirm("Forget all friendships and start over?")) return;

  localStorage.removeItem("cats");
  location.reload();
});
```

- `confirm(message)` shows a dialog box with OK and Cancel. It *waits* until the user answers, then returns `true` (OK) or `false` (Cancel).
- `!confirm(...)` is `true` when the user clicked Cancel. In that case, `return` stops the function before anything is deleted.
- This is the "return early" pattern from Lesson 6.
</details>

### Practice 2: How many times have you visited?

Show "Welcome back! This is visit number 5" in the console (or on the page), counting each time the page is loaded.

<details>
<summary>Solution, explained</summary>

```js
const visits = parseInt(localStorage.getItem("visits") || "0") + 1;
localStorage.setItem("visits", visits);
console.log(`Welcome back! This is visit number ${visits}`);
```

- On the first visit, `getItem("visits")` is `null`. **`a || b`** gives `a` if `a` is "truthy" (a real value), otherwise `b`. `null` isn't truthy, so you get `"0"`. This is a common trick for default values.
- `parseInt` turns the stored string into a number (everything in `localStorage` is a string!), and `+ 1` counts this visit.
- `setItem("visits", visits)` with a number is fine: numbers are automatically turned into strings like `"5"`. It's only objects and arrays that turn into `"[object Object]"`, which is why they need `JSON.stringify`.
</details>

---

## Check your understanding

<details>
<summary>1. What does <code>localStorage.getItem("nothingHere")</code> return?</summary>

`null`.
</details>

<details>
<summary>2. Why can't you save the <code>cats</code> array in <code>localStorage</code> directly?</summary>

`localStorage` only stores strings. Converting an array of objects to a string directly gives useless text like `"[object Object]"`. `JSON.stringify` turns it into a JSON string that holds all the data, and `JSON.parse` turns it back.
</details>

<details>
<summary>3. If <code>JSON.parse</code> throws an error inside <code>try</code>, what happens to the lines after it inside the <code>try</code>?</summary>

They're skipped. JavaScript jumps straight into the `catch` block, and then continues after the whole `try`/`catch`.
</details>

<details>
<summary>4. Is data in <code>localStorage</code> shared between all visitors of your website?</summary>

No. It's stored in each visitor's own browser, on their own computer. Each visitor has their own.
</details>

---

## Your code at the end of this lesson

Your `script.js` is the [Lesson 8 code](08-one-source-of-truth.md#part-3-the-finished-code-explained) with the changes shown in Part 3 above. Your `index.html` has the toolbar with the reset button, and your `style.css` has the toolbar styles.

Commit: `git add .` then `git commit -m "Lesson 9: save friendships"`.

[Next: Lesson 10, Add your own cats →](10-add-your-own-cats.md)
