# Lesson 6: Keyboard controls for the lightbox

[← Lesson 5](05-meows.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 7 →](07-cards-from-data.md)

**What you'll build:** when a cat's big picture (the lightbox) is open, pressing **Escape** closes it, and the **← →** arrow keys switch to the previous or next cat.

**What you'll learn:** keyboard events, the event object, `location.hash`, string methods, `&&` and `||`, arrays and `indexOf`, the `%` operator, and returning early from a function.

**Start from:** [your code at the end of Lesson 5](05-meows.md#your-code-at-the-end-of-this-lesson). This lesson adds new code at the **end** of `script.js`, outside the forEach.

---

## Part 1: How it works

### 6.1 How your lightbox works now (no JavaScript yet)

Your lightbox is built with HTML and CSS only. Here's how it works:

1. Penny's picture is inside `<a href="#penny-lightbox">`. Clicking it changes the URL to end in `#penny-lightbox`. That last part of the URL, starting with `#`, is called the **hash** (or *fragment*).
2. In your CSS, `.lightbox:target` means "the lightbox whose `id` matches the current hash". That one gets `display: flex`, so it appears.
3. The lightbox itself is a link to `#`. Clicking it changes the hash to empty, so no lightbox matches `:target` any more, and it hides.

So **opening and closing a lightbox is just changing the hash.** JavaScript can change the hash too, so it can open and close lightboxes.

### 6.2 Listening for keys on the whole page

Clicks happen on a specific button, so you listened on that button. But a key press doesn't belong to a button; it happens on the whole page. So you listen on **`document`**:

```js
document.addEventListener("keydown", () => {
  console.log("A key was pressed");
});
```

**`"keydown"`** fires the moment a key is pressed down. (If you hold the key, it fires again and again.) There's also `"keyup"`, for when it's released.

### 6.3 The event object: which key was it?

Every time the browser calls an event handler, it hands it an **event object** with details about what happened. You just have to give your function a parameter to receive it. By convention, it's called `event`:

```js
document.addEventListener("keydown", (event) => {
  console.log(event.key);
});
```

Add this to your script for a moment, refresh, and press some keys. You'll see names like:

| Key | `event.key` |
|---|---|
| Escape | `"Escape"` |
| → | `"ArrowRight"` |
| ← | `"ArrowLeft"` |
| Enter | `"Enter"` |
| Space | `" "` (a space) |
| A | `"a"` (or `"A"` with Shift) |

These names are case-sensitive: `"Escape"`, not `"escape"` or `"Esc"`.

The event object has many other properties. For clicks, `event.target` is the exact element that was clicked; you'll use that in Lesson 8. Your click handlers received the event object too, all along; they just didn't have a parameter to catch it.

Remove the test listener before continuing.

### 6.4 `location.hash`: reading and changing the hash

`location` is a built-in object that describes the page's address. `location.hash` is the hash part:

```js
location.hash   // "#penny-lightbox" while Penny's lightbox is open, "" when there's no hash
```

You can also set it. That works just like clicking a link to that hash:

```js
location.hash = "fatty-lightbox";   // opens Fatty's lightbox (the # is added for you)
location.hash = "";                 // closes it
```

Open a lightbox by clicking a picture, then try these in the console.

### 6.5 Strings have methods too

Strings are values with their own methods. Two useful ones:

```js
"#penny-lightbox".slice(1)               // "penny-lightbox"
"#penny-lightbox".endsWith("-lightbox")  // true
"Penny".endsWith("y")                    // true
```

- **`slice(start)`** gives you the part of the string from position `start` to the end. Positions count from 0, like list indexes, so `slice(1)` cuts off the first character, here the `#`.
- **`endsWith(text)`** checks whether the string ends with that text, and gives `true` or `false`.

There are many more, like `startsWith`, `includes`, `toLowerCase` and `trim`. You'll meet some of them in later lessons.

### 6.6 Combining conditions: `&&` and `||`

```js
if (event.key === "Escape" && location.hash.endsWith("-lightbox")) {
  // ...
}
```

- **`&&`** means **and**: the whole thing is `true` only if *both* sides are true.
- **`||`** means **or**: the whole thing is `true` if *at least one* side is true.

```js
true && true     // true
true && false    // false
true || false    // true
false || false   // false
```

So the condition above means: "the key was Escape, **and** a lightbox is currently open."

### 6.7 Arrays: your own lists

To switch to the next cat, the code needs to know the order of the cats. You'll write that order down as an **array**: an ordered list of values, written in square brackets:

```js
const lightboxIds = ["penny-lightbox", "fatty-lightbox", "manuel-lightbox"];
```

Arrays work like the lists from `querySelectorAll`, but you create them yourself, and they have many more methods:

```js
lightboxIds[0]                       // "penny-lightbox"
lightboxIds.length                   // 3
lightboxIds.indexOf("fatty-lightbox") // 1: the position of that item
lightboxIds.indexOf("garfield")       // -1: means "not in the array"
```

**`indexOf`** searches the array for a value and returns its position. If the value isn't in the array, it returns **`-1`**. That's a convention: -1 can never be a real position, so it clearly means "not found".

### 6.8 Wrapping around with `%`

When you're at the last cat (Manuel, index 2) and press →, you should go back to the first cat (index 0). The **remainder operator `%`** does that wrap-around for you.

`a % b` is the remainder after dividing `a` by `b`: what's left over after taking out as many whole `b`s as possible.

```js
7 % 3   // 1   (7 = 3 + 3 + 1)
6 % 3   // 0   (6 = 3 + 3, nothing left)
2 % 3   // 2   (3 doesn't fit into 2 at all, so all 2 are left)
```

With 3 cats, `(index + 1) % 3` gives the next index, and wraps after the last one:

| Current index | `index + 1` | `(index + 1) % 3` |
|---|---|---|
| 0 (Penny) | 1 | **1** (Fatty) |
| 1 (Fatty) | 2 | **2** (Manuel) |
| 2 (Manuel) | 3 | **0** (Penny) ← wrapped around! |

**Going backwards** has a trap: `(0 - 1) % 3` is **`-1`** in JavaScript, not 2. The fix is to add the length before taking the remainder, which keeps the number positive:

| Current index | `index - 1 + 3` | `(index - 1 + 3) % 3` |
|---|---|---|
| 0 (Penny) | 2 | **2** (Manuel) ← wrapped around! |
| 1 (Fatty) | 3 | **0** (Penny) |
| 2 (Manuel) | 4 | **1** (Fatty) |

### 6.9 `return`: stop the function early

The keyboard handler runs for **every** key press on the page, even when no lightbox is open. In that case, it should do nothing. A neat way to write that is to **return early**:

```js
document.addEventListener("keydown", (event) => {
  const index = lightboxIds.indexOf(location.hash.slice(1));
  if (index === -1) return;   // no lightbox is open: stop here

  // ...the rest only runs if a lightbox IS open
});
```

`return` ends the function immediately; the lines after it don't run. (In Lesson 4's `randomItem`, `return` also handed back a value; here there's nothing to hand back, so it just stops.)

An `if` whose body is only one statement can be written on one line, without `{ }`, as above.

This pattern (check for the cases where there's nothing to do, return early, then handle the real case) keeps code flat and easy to read, instead of wrapping everything in a big `if`.

---

## Part 2: Build it step by step

### Step 1: Escape closes the lightbox

At the **end** of `script.js` (after the forEach's closing `});`), add:

```js
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && location.hash.endsWith("-lightbox")) {
    location.hash = "";
  }
});
```

Open a picture, press Escape: the lightbox closes.

Why check the hash too? Without that check, pressing Escape on a normal page would also set the hash to empty. That would add a `#` to the address and could make the page jump.

### Step 2: The order of the cats

Above your keyboard listener, add the array:

```js
const lightboxIds = ["penny-lightbox", "fatty-lightbox", "manuel-lightbox"];
```

### Step 3: Find out which lightbox is open

Rewrite your keyboard listener to start like this:

```js
document.addEventListener("keydown", (event) => {
  const currentId = location.hash.slice(1);       // "#fatty-lightbox" → "fatty-lightbox"
  const index = lightboxIds.indexOf(currentId);   // → 1

  if (index === -1) return;   // no lightbox is open

  // the keys are handled here (next step)
});
```

When no lightbox is open, the hash is `""`, so `currentId` is `""`, which isn't in the array: `index` is -1, and the function stops. This check now also covers what `endsWith` did in Step 1, so you don't need it any more.

### Step 4: Handle the three keys

Replace the comment with an `if` / `else if` chain:

```js
  if (event.key === "Escape") {
    location.hash = "";
  } else if (event.key === "ArrowRight") {
    location.hash = lightboxIds[(index + 1) % lightboxIds.length];
  } else if (event.key === "ArrowLeft") {
    location.hash = lightboxIds[(index - 1 + lightboxIds.length) % lightboxIds.length];
  }
```

Use `lightboxIds.length` instead of writing `3`, so the code still works if you add a cat to the array.

Test: open Penny, press → three times (Fatty, Manuel, Penny again), then ← (Manuel), then Escape.

---

## Part 3: The finished code, explained

```js
// The order in which the arrow keys go through the cats
const lightboxIds = ["penny-lightbox", "fatty-lightbox", "manuel-lightbox"];

document.addEventListener("keydown", (event) => {
  // Which lightbox is open? "#fatty-lightbox" → "fatty-lightbox" → index 1
  const currentId = location.hash.slice(1);
  const index = lightboxIds.indexOf(currentId);

  // No lightbox open (index is -1)? Then this key press is none of our business.
  if (index === -1) return;

  if (event.key === "Escape") {
    location.hash = "";                    // close the lightbox
  } else if (event.key === "ArrowRight") {
    // next cat, wrapping from the last back to the first
    location.hash = lightboxIds[(index + 1) % lightboxIds.length];
  } else if (event.key === "ArrowLeft") {
    // previous cat, wrapping from the first to the last (+ length keeps it positive)
    location.hash = lightboxIds[(index - 1 + lightboxIds.length) % lightboxIds.length];
  }
});
```

### What happens, in order

**You open Penny's picture and press ←:**

1. The browser fires `keydown` on the page and calls your function with an event object whose `key` is `"ArrowLeft"`.
2. `location.hash` is `"#penny-lightbox"`, so `currentId` is `"penny-lightbox"`, and `index` is `0`.
3. `index` isn't -1, so the function carries on.
4. `"ArrowLeft"` isn't `"Escape"` or `"ArrowRight"`, so the third block runs.
5. `(0 - 1 + 3) % 3` = `2 % 3` = `2`. `lightboxIds[2]` is `"manuel-lightbox"`.
6. The hash becomes `#manuel-lightbox`. The CSS `:target` rule now matches Manuel's lightbox: Penny's hides, Manuel's shows.

**You press a key while no lightbox is open:** `index` is -1, the function returns at line 3, and nothing happens.

> You might notice that closing the lightbox makes the page jump back to the top. That's caused by the hash-based design (it also happens with your original click-to-close), not by your JavaScript. One of the Lesson 12 challenges replaces the lightbox with a `<dialog>` element, which fixes it.

---

## Common mistakes

**Nothing happens when you press a key.**
- Did you listen on `document`? A listener on a button only gets key presses while that button has focus.
- Did you give the function the `event` parameter? Without it, `event.key` doesn't exist.

**`ReferenceError: event is not defined`**
The function's parameter is missing: `(event) => { ... }`, not `() => { ... }`.

**Escape doesn't work, but there's no error.**
Check the spelling and capitals: `"Escape"`, not `"escape"` or `"Esc"`. Use `console.log(event.key)` to see the exact name.

**Going left from Penny does nothing, or goes to `#undefined`.**
You wrote `(index - 1) % length`, which is -1 for Penny, and `lightboxIds[-1]` is `undefined`. Add the length first: `(index - 1 + length) % length`.

**`indexOf` always returns -1.**
You probably searched with the `#` still in the string. `location.hash` includes the `#`, but your array doesn't. That's what `.slice(1)` is for.

---

## Practice

### Practice 1: Home and End

Pressing **Home** opens the first cat, and **End** opens the last one (while a lightbox is open).

<details>
<summary>Solution, explained</summary>

Add two more `else if` blocks to the chain:

```js
  } else if (event.key === "Home") {
    location.hash = lightboxIds[0];
  } else if (event.key === "End") {
    location.hash = lightboxIds[lightboxIds.length - 1];
  }
```

- The first item is always at index `0`.
- The last item is always at index `length - 1` (with 3 items, that's 2). Using `length - 1` instead of `2` keeps working when the array grows.
</details>

### Practice 2: Number keys

While a lightbox is open, pressing **1**, **2** or **3** opens that cat (1 = Penny).

<details>
<summary>Hint</summary>

`event.key` for the 1 key is the *string* `"1"`. You need a number to use as an index. And remember that the cat the user calls "1" is at index 0.
</details>

<details>
<summary>Solution, explained</summary>

Add this after the `if (index === -1) return;` line:

```js
  const number = parseInt(event.key);   // "2" → 2, "a" → NaN
  if (number >= 1 && number <= lightboxIds.length) {
    location.hash = lightboxIds[number - 1];
    return;
  }
```

- `parseInt` turns the key's name into a number. For keys that aren't digits, it gives `NaN`.
- The condition checks that the number is between 1 and the number of cats. Any comparison with `NaN` is `false`, so letter keys don't pass.
- `number - 1` turns "human counting" (1, 2, 3) into indexes (0, 1, 2).
- `return` stops the function, so the Escape/arrow checks below don't run for this key.
</details>

---

## Check your understanding

<details>
<summary>1. Why is the keyboard listener added to <code>document</code> and not to a button?</summary>

Key presses belong to the whole page, not to a particular element. A listener on `document` hears every key press, wherever the focus is.
</details>

<details>
<summary>2. What is <code>"#manuel-lightbox".slice(1)</code>?</summary>

`"manuel-lightbox"`: everything from position 1 to the end, so without the `#` at position 0.
</details>

<details>
<summary>3. What does <code>indexOf</code> return when the value isn't in the array, and why that value?</summary>

`-1`. It can never be a real position (positions start at 0), so it clearly means "not found".
</details>

<details>
<summary>4. With 4 cats, what is <code>(3 + 1) % 4</code>? What does that mean for the → key?</summary>

`0`. Pressing → on the last cat (index 3) wraps around to the first cat (index 0).
</details>

<details>
<summary>5. What does <code>if (index === -1) return;</code> do?</summary>

If no lightbox is open, it ends the function immediately, so none of the code after it runs.
</details>

---

## Your code at the end of this lesson

Your Lesson 5 code stays the same. At the end of `script.js`, you now also have:

```js
const lightboxIds = ["penny-lightbox", "fatty-lightbox", "manuel-lightbox"];

document.addEventListener("keydown", (event) => {
  const currentId = location.hash.slice(1);
  const index = lightboxIds.indexOf(currentId);

  if (index === -1) return;

  if (event.key === "Escape") {
    location.hash = "";
  } else if (event.key === "ArrowRight") {
    location.hash = lightboxIds[(index + 1) % lightboxIds.length];
  } else if (event.key === "ArrowLeft") {
    location.hash = lightboxIds[(index - 1 + lightboxIds.length) % lightboxIds.length];
  }
});
```

Commit: `git add .` then `git commit -m "Lesson 6: keyboard controls"`.

[Next: Lesson 7, Build the cards from data →](07-cards-from-data.md)
