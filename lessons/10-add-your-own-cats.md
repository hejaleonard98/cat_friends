# Lesson 10: Add your own cats

[← Lesson 9](09-remember-friendships.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 11 →](11-find-new-friends.md)

**What you'll build:** a form where you type a cat's name, a picture URL and a description. When you submit it, a new card appears, and it's saved like the others.

**What you'll learn:** HTML forms, the `submit` event, `preventDefault`, reading form values with `FormData`, `trim`, validation, `||` for default values, unique ids with `Date.now()`, and protecting your page against harmful input (XSS) by escaping HTML.

**Start from:** [your code at the end of Lesson 9](09-remember-friendships.md#your-code-at-the-end-of-this-lesson).

---

## Part 1: How it works

### 10.1 Forms

An HTML **form** groups input fields together with a submit button:

```html
<form class="addCatForm">
    <label>Name <input name="name" required maxlength="20"></label>
    <button type="submit">Add cat</button>
</form>
```

- **`<input>`** is a text field. **`<textarea>`** is a text field with several lines.
- **`name="..."`** is the field's name. You'll use it to read the field's value in JavaScript. Without a `name`, the field's value is ignored.
- **`<label>`** around a field connects the text to the field: clicking the text focuses the field, and screen readers read the label out when the field is focused.
- **`<button type="submit">`** submits the form. So does pressing **Enter** in a text field.

HTML gives you some checks for free, before your JavaScript even runs:

| Attribute | Effect |
|---|---|
| `required` | The form can't be submitted while this field is empty. |
| `maxlength="20"` | You can't type more than 20 characters. |
| `type="url"` | The value must look like a web address (`https://...`). |

When a check fails, the browser shows a message next to the field and doesn't submit.

### 10.2 The `submit` event, and preventing the default

To react to a form, listen for **`submit`** on the **form**, not for `click` on the button. `submit` fires however the form is submitted: by clicking the button *or* by pressing Enter in a field.

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  // ...handle the form yourself
});
```

**Why `event.preventDefault()`?** Forms are older than JavaScript. By default, submitting a form makes the browser **send the data to a server and load a new page**. Your page doesn't have a server, so the browser just reloads the page, with the form's values added to the address (`index.html?name=Mochi&...`). Any work your JavaScript did is thrown away.

Many events have a **default action** like this: a click on a link navigates, a submit sends the form. **`event.preventDefault()`** tells the browser: "don't do your default thing, I'm handling it." It should be the first line of your submit handler.

### 10.3 Reading the values: `FormData`

Every input element has a **`value`** property with its current text. You could find each input and read its value. But for a whole form, **`FormData`** is easier:

```js
const data = new FormData(form);
data.get("name")          // whatever is typed in the field with name="name"
data.get("description")   // the textarea with name="description"
```

`new FormData(form)` collects every named field of the form. `data.get(...)` reads one by its `name`. The values are always **strings**. If no field has that name, you get `null`.

### 10.4 Cleaning input: `trim`

Users type extra spaces by accident: `"  Mochi "`. **`trim()`** removes spaces (and tabs and line breaks) from the start and end of a string:

```js
"  Mochi  ".trim()   // "Mochi"
"   ".trim()          // "" (an empty string)
```

The second line shows why this matters for validation. `required` only checks that the field isn't empty, so a name made of only spaces passes it. After trimming, it becomes `""`, and your code can reject it:

```js
if (name === "") return;
```

**Never fully trust what users type.** HTML checks help the user, but your code should still check the values it receives.

### 10.5 A unique id: `Date.now()`

Every cat needs an `id`, and no two can be the same: your code finds cats by id, and the lightbox uses it in its HTML `id`. You can't use the name: two cats might be called "Luna", and names can contain spaces, which aren't allowed in HTML ids.

**`Date.now()`** returns the number of milliseconds since 1 January 1970. It's a different number every millisecond, so it makes a simple unique id:

```js
`cat-${Date.now()}`   // "cat-1765573921512"
```

(The `cat-` at the start is there because it's nicer to have ids that start with a letter.)

### 10.6 `||` for default values

`a || b` gives `a` if `a` is a "real" value, and `b` otherwise. Empty strings, `0`, `null` and `undefined` don't count as real values (JavaScript calls them **falsy**). This is a quick way to write "use this, or else a default":

```js
const name = "" || "Unnamed cat";      // "Unnamed cat"
const name2 = "Mochi" || "Unnamed cat"; // "Mochi"
```

You'll use it for a cat that has no sound file.

### 10.7 The danger: users can inject HTML (XSS)

Your `cardHTML` puts the cat's name straight into the HTML string, and `innerHTML` turns that string into elements. Until now, only *you* wrote the data. But now **users** type it.

What if someone types this as the cat's name?

```html
<img src="x" onerror="alert('Hacked!')">
```

Your template puts it into the card's HTML. `innerHTML` creates a real `<img>` element. Its picture `x` doesn't exist, so the browser runs the `onerror` code: **the user just ran their own JavaScript on your page.** Instead of an alert, it could be code that steals information or changes what the page shows. And since the cat is saved in `localStorage`, the code would run again on every visit.

This attack is called **XSS** (cross-site scripting), and it's one of the most common security holes on real websites. Here, only the user themself would be affected, but as soon as data is shared between users (for example, on a website where people post cats for others to see), it becomes dangerous.

**Try it** after building the form (Part 2, Step 5), so you see it with your own eyes. Then fix it.

### 10.8 The fix: escaping

The fix is to **escape** the text before putting it into HTML: replace the characters that have a special meaning in HTML with codes that just *display* that character:

| Character | Escaped | Why it's dangerous |
|---|---|---|
| `&` | `&amp;` | Starts a code like `&lt;` |
| `<` | `&lt;` | Starts a tag |
| `>` | `&gt;` | Ends a tag |
| `"` | `&quot;` | Ends an attribute value like `alt="..."` |
| `'` | `&#39;` | Ends an attribute value written with single quotes |

The browser shows `&lt;` as the character `<`, but doesn't treat it as the start of a tag. So the evil name is shown on the page as harmless text.

A function that does this:

```js
function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
```

- **`String(text)`** makes sure you have a string, even if you pass in a number (like `cat.friends`).
- **`replaceAll(a, b)`** returns a new string where every `a` is replaced by `b`.
- The calls are **chained**: each `replaceAll` works on the result of the one before it.
- **`&` must be replaced first.** Otherwise the `&` in the `&lt;` you just created would be turned into `&amp;lt;`, and the page would show the text `&lt;` instead of `<`.

Then, in your templates, wrap **every value that could come from a user** in `escapeHTML(...)`:

```js
<h2 class="nameText">${escapeHTML(cat.name)}</h2>
```

> Remember `textContent` from Lesson 1? It's always safe, because it never interprets HTML. The danger only exists with `innerHTML`. A good rule: use `textContent` for text, and when you use `innerHTML` with data, escape the data.

---

## Part 2: Build it step by step

### Step 1: The form

In `index.html`, after the `.articles` section (still inside `<main>`):

```html
<form class="addCatForm">
    <h2>Add a cat friend</h2>
    <label>Name <input name="name" required maxlength="20"></label>
    <label>Picture URL <input name="image" type="url" required></label>
    <label>Description <textarea name="description" required maxlength="200"></textarea></label>
    <button type="submit">Add cat</button>
</form>
```

Some CSS to start with (at the end of `style.css`):

```css
.addCatForm {
    font-family: "PT Serif", "serif";
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 400px;
    margin: 32px auto;
    padding: 16px;
    border-radius: 12px;
    background-color: rgba(20, 118, 193, 0.1);
}

.addCatForm label {
    display: flex;
    flex-direction: column;
}

.addCatForm input,
.addCatForm textarea {
    font-family: inherit;
    font-size: 16px;
    padding: 6px;
}

.addCatForm button {
    font-family: inherit;
    font-size: 16px;
    padding: 8px;
    border: none;
    border-radius: 12px;
    background-color: rgb(20, 118, 193);
    color: aliceblue;
    cursor: pointer;
}
```

Style it however you like; you know CSS.

### Step 2: Listen for submit

In `script.js`:

```js
const addCatForm = document.querySelector(".addCatForm");

addCatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Form submitted!");
});
```

Fill in the form and submit. You should see the message, and the page should **not** reload. Now comment out the `preventDefault` line (put `//` in front of it) and submit again: the page reloads, and the address bar gets `?name=...`. That's the default action. Put the line back.

### Step 3: Read and clean the values

Replace the `console.log` with:

```js
  const data = new FormData(addCatForm);
  const name = data.get("name").trim();
  const image = data.get("image").trim();
  const description = data.get("description").trim();

  if (name === "" || description === "") return;

  console.log(name, image, description);
```

`name === "" || description === ""` means "the name is empty **or** the description is empty". In that case, the function stops. (The image URL is already checked by `type="url"` and `required`.)

Submit the form and check the console.

### Step 4: Add the cat

Replace the `console.log` with:

```js
  cats.push({
    id: `cat-${Date.now()}`,
    name: name,
    image: image,
    alt: `Picture of ${name}`,
    description: description,
    friends: 0,
    isFriend: false,
  });

  saveCats();
  render();
  addCatForm.reset();
```

- **`cats.push(...)`** adds the new object at the end of the array. (`cats` is a `const`, but `push` changes the array's *contents*, not which array `cats` is, so that's allowed. It's the same idea as changing a key in a `const` object.)
- The object has the same keys as your other cats, so `cardHTML` can display it. A new cat has 0 friends and isn't your friend yet.
- It has no `sound` key; see Step 6.
- Then the usual: save, render. And **`form.reset()`** empties all the fields, ready for the next cat.

Try it: right-click any cat picture on the web, choose *Copy image address*, and use that as the URL. The new card appears, and survives a refresh. The friend and pat buttons work immediately, thanks to event delegation (Lesson 8). Arrow keys in the lightbox include it too.

### Step 5: See the danger, then fix it

Add a cat with this name (it fits in 20 characters):

```
<b>Bold</b>
```

The name appears **in bold**: your page turned the user's text into HTML. That's proof that users can inject any HTML, including the dangerous kind from 10.7.

Fix it. Add the `escapeHTML` function from 10.8 near the top of `script.js` (with your other helpers). Then use it in `cardHTML` and `lightboxHTML` for every value that comes from the data:

```js
<article data-id="${escapeHTML(cat.id)}">
...
<a href="#${escapeHTML(cat.id)}-lightbox">
  <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.alt)}">
...
<h2 class="nameText">${escapeHTML(cat.name)}</h2>
...
<p class="profileText">${escapeHTML(cat.description)}</p>
```

And in `lightboxHTML`:

```js
<a href="#" class="lightbox" id="${escapeHTML(cat.id)}-lightbox">
  <img src="${escapeHTML(cat.image)}" alt="Full size picture of ${escapeHTML(cat.name)}">
```

The `id` is created by your own code, but escaping it too costs nothing, and it's a good habit: you don't have to think about which values are safe.

Refresh. The bold cat now shows `<b>Bold</b>` as plain text. Delete it with Reset (or keep it as a trophy).

### Step 6: A meow for cats without a sound

New cats have no `sound` key, so `cat.sound` is `undefined`, and `new Audio(undefined)` fails. Make `playMeow` fall back to the browser's voice:

```js
function playMeow(cat) {
  if (cat.sound) {
    new Audio(cat.sound).play();
  } else {
    speechSynthesis.speak(new SpeechSynthesisUtterance("Meow!"));
  }
}
```

`if (cat.sound)` is true when the cat has a sound (a non-empty string), and false when it's `undefined`. That's "truthy" and "falsy" from 10.6 again. (You could also use `||` to fall back to one of your files: `new Audio(cat.sound || "sounds/penny.mp3")`.)

---

## Part 3: The finished code, explained

New in `script.js`:

```js
// ================= Helpers =================
// Makes text safe to put inside HTML: special characters become harmless codes.
// & must come first, or it would also change the & in the codes added after it.
function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// (cardHTML and lightboxHTML now wrap every ${cat.something} in escapeHTML)

// ================= Actions =================
function playMeow(cat) {
  if (cat.sound) {
    new Audio(cat.sound).play();
  } else {
    // Cats added by users have no sound file: let the browser say it
    speechSynthesis.speak(new SpeechSynthesisUtterance("Meow!"));
  }
}

// ================= Add a cat =================
const addCatForm = document.querySelector(".addCatForm");

addCatForm.addEventListener("submit", (event) => {
  event.preventDefault();   // stop the browser from reloading the page

  // Read the fields by their name="" attributes, and remove extra spaces
  const data = new FormData(addCatForm);
  const name = data.get("name").trim();
  const image = data.get("image").trim();
  const description = data.get("description").trim();

  // "required" lets "   " through, so check again after trimming
  if (name === "" || description === "") return;

  cats.push({
    id: `cat-${Date.now()}`,   // unique, and safe to use in an HTML id
    name: name,
    image: image,
    alt: `Picture of ${name}`,
    description: description,
    friends: 0,
    isFriend: false,
  });

  saveCats();
  render();
  addCatForm.reset();   // empty the fields for the next cat
});
```

### What happens, in order

**You type "Mochi", a URL and a description, and press Enter:**

1. The browser checks `required`, `maxlength` and `type="url"`. They pass, so it fires `submit` on the form.
2. Your handler runs. `preventDefault()` cancels the reload.
3. `FormData` reads the three fields. `trim` removes extra spaces.
4. Neither the name nor the description is empty, so the code continues.
5. A new cat object with a unique id is pushed onto `cats`.
6. `saveCats()` stores the array, now with four cats, in `localStorage`.
7. `render()` builds four cards. Every value goes through `escapeHTML` on the way.
8. `reset()` clears the form.

**You click Mochi's meow button:** the delegated listener finds Mochi's object. `cat.sound` is `undefined`, so `playMeow` uses the browser's voice.

---

## Common mistakes

**The page reloads when you submit, and the new cat is gone.**
`event.preventDefault()` is missing, or your listener is on the button's `click` instead of the form's `submit`.

**`TypeError: Cannot read properties of null (reading 'trim')`**
`data.get(...)` returned `null`, because no field has that `name`. Check that the strings in `data.get` match the `name=""` attributes in the HTML exactly.

**The form submits empty values or names made of spaces.**
Check the `required` attributes, and the `if (... === "") return;` line after trimming.

**A name with `&` shows up as `&amp;` on the page.**
In `escapeHTML`, `&` isn't replaced first, so codes get escaped twice. Make `replaceAll("&", "&amp;")` the first replacement.

**The new cat's picture is a broken image.**
Some websites block their images from being shown on other sites. Try another picture. An address that ends in `.jpg` or `.png` usually works best.

**`TypeError: replaceAll is not a function`**
Your browser is very old. Update it. (Or use `replace` with a regular expression, like `replace(/&/g, "&amp;")`. That's a topic for later.)

---

## Practice

### Practice 1: Show an error message

Instead of silently doing nothing when the name or description is only spaces, show a message under the form: "Please fill in a name and a description."

<details>
<summary>Solution, explained</summary>

In `index.html`, add an empty paragraph inside the form, just before the button:

```html
<p class="formError" role="alert"></p>
```

In `script.js`, replace the check:

```js
  const formError = document.querySelector(".formError");

  if (name === "" || description === "") {
    formError.textContent = "Please fill in a name and a description.";
    return;
  }
  formError.textContent = "";   // clear any old message when the form is OK
```

- The paragraph exists but is empty, so it's invisible. Setting its `textContent` shows the message.
- When the form is OK, the message is cleared, so an old error doesn't stay visible.
- `role="alert"` makes screen readers read the message out as soon as it appears.
- Note that this uses `textContent`, not `innerHTML`, so there's nothing to escape.

Give `.formError` a red colour in your CSS.
</details>

### Practice 2: A character counter

Under the description, show how many characters are left: "153 characters left". It updates while typing.

<details>
<summary>Solution, explained</summary>

In `index.html`, after the description's `</label>`:

```html
<p class="charCount">200 characters left</p>
```

In `script.js`:

```js
const descriptionField = addCatForm.querySelector("textarea");
const charCount = document.querySelector(".charCount");

descriptionField.addEventListener("input", () => {
  const left = 200 - descriptionField.value.length;
  charCount.textContent = `${left} characters left`;
});
```

- The **`input`** event fires every time the field's value changes: on every keystroke, paste or delete.
- `descriptionField.value` is the current text, and `.length` is its number of characters. (Strings have a `length` too, just like arrays.)
- After `form.reset()`, the counter still shows the old number. To fix that, also set `charCount.textContent = "200 characters left";` after the reset in your submit handler.
</details>

---

## Check your understanding

<details>
<summary>1. Why listen for <code>submit</code> on the form, instead of <code>click</code> on the button?</summary>

`submit` fires however the form is submitted, including by pressing Enter in a field. A click listener on the button would miss that.
</details>

<details>
<summary>2. What does <code>event.preventDefault()</code> prevent in a submit handler?</summary>

The browser's default action for forms: sending the data and loading a new page (here: reloading the page).
</details>

<details>
<summary>3. What is <code>"  hi  ".trim()</code>?</summary>

`"hi"`.
</details>

<details>
<summary>4. A user names their cat <code>&lt;img src=x onerror="alert(1)"&gt;</code>. What happens with and without <code>escapeHTML</code>?</summary>

Without it, `innerHTML` creates a real `img` element, and its `onerror` code runs: the user ran their own JavaScript on your page (XSS). With it, the special characters are turned into codes, and the name is shown as harmless text.
</details>

<details>
<summary>5. Why must <code>&amp;</code> be the first character escaped?</summary>

The other replacements add `&` characters (like in `&lt;`). If `&` were replaced after them, those would be escaped a second time, and the page would show `&lt;` instead of `<`.
</details>

---

## Your code at the end of this lesson

Your `script.js` is the Lesson 9 code plus the changes in Part 3: `escapeHTML` (used in both templates), the new `playMeow`, and the form handler. Your `index.html` has the form, and your `style.css` has its styles.

Commit: `git add .` then `git commit -m "Lesson 10: add your own cats"`.

[Next: Lesson 11, Find new friends on the internet →](11-find-new-friends.md)
