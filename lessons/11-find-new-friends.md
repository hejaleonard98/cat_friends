# Lesson 11: Find new friends on the internet

[← Lesson 10](10-add-your-own-cats.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 12 →](12-final-challenges.md)

**What you'll build:** a **🔍 Find a new friend** button. Clicking it downloads a random cat picture from a free online service and adds it as a new card, with a random name.

**What you'll learn:** what APIs are, how requests and responses work, asynchronous code, promises, `fetch`, `async`/`await`, checking for errors with `response.ok`, `throw`, `try`/`catch`/`finally`, and showing a loading state.

**Start from:** [your code at the end of Lesson 10](10-add-your-own-cats.md#your-code-at-the-end-of-this-lesson).

---

## Part 1: How it works

### 11.1 Clients, servers, requests and responses

Every time your browser loads something from the internet, the same thing happens:

1. Your browser (the **client**) sends a **request** to a computer on the internet (a **server**): "please give me what's at this address".
2. The server sends back a **response**: the thing you asked for (or an error).

When you open a website, the response is an HTML page, and the browser shows it. But some addresses are made for *programs* instead of people: their response is **data**, usually as **JSON** (which you know from Lesson 9). A service like that is called an **API** (Application Programming Interface).

Open this address in a new browser tab, and refresh a few times:

**https://api.thecatapi.com/v1/images/search**

You'll see something like:

```json
[{"id":"4sk","url":"https://cdn2.thecatapi.com/images/4sk.jpg","width":3648,"height":2736}]
```

That's JSON: an **array** with one **object** in it. The object's `url` is the address of a random cat picture. Every request gives a different cat. That's what you'll use.

### 11.2 Status codes: did it work?

Every response comes with a **status code**, a number that says how it went:

| Code | Meaning |
|---|---|
| **200** | OK: here's what you asked for |
| **404** | Not Found: that address doesn't exist |
| **429** | Too Many Requests: slow down |
| **500** | Internal Server Error: something broke on the server |

Roughly: codes from 200 to 299 mean success; 400–499 mean the request was wrong; 500–599 mean the server had a problem.

### 11.3 Asynchronous code: not waiting around

Downloading takes time: maybe 100 milliseconds, maybe 5 seconds on a slow connection. What should JavaScript do while waiting?

If it simply stopped and waited, **the whole page would freeze**: no clicks, no scrolling, no animations, until the download finished. That would be terrible.

So JavaScript doesn't wait. It **starts** the download, **carries on** with other things, and **comes back** to handle the result when it arrives. Code that works like this is called **asynchronous** ("not at the same time").

You've already seen this! `setTimeout` (Lesson 4) and `addEventListener` both register a function that runs *later*, while the rest of your code carries on. Downloading works the same way.

Think of a restaurant that gives you a **buzzer** when you order. You don't stand at the counter waiting; you sit down and talk. When the food is ready, the buzzer goes off, and you go and get it.

### 11.4 Promises

In JavaScript, that buzzer is called a **promise**. When you start something that takes time, you immediately get back a **promise object**: an "I owe you" for a value that isn't there yet.

A promise is always in one of three states:

- **pending**: still waiting (the food is being cooked),
- **fulfilled**: done, and the value is ready (the buzzer went off),
- **rejected**: it failed, and there's an error instead (they ran out of food).

### 11.5 `fetch`: requesting a URL

**`fetch(url)`** sends a request to the URL, and immediately returns a **promise** for the response:

```js
const promise = fetch("https://api.thecatapi.com/v1/images/search");
console.log(promise);   // Promise {<pending>}: the response isn't here yet!
```

To get the actual response, you have to **wait for the promise**. That's what `await` is for.

### 11.6 `async` and `await`

**`await`** in front of a promise means: "pause *this function* until the promise is done, then give me its value."

```js
const response = await fetch("https://api.thecatapi.com/v1/images/search");
```

Now `response` is the real response object, not a promise.

The magic is that `await` only pauses **the function it's in**, not the whole page. While that function is paused, the browser carries on: clicks work, animations play. When the response arrives, the function continues from where it was paused.

**`await` can only be used inside a function marked `async`:**

```js
async function getCatPicture() {
  const response = await fetch("https://api.thecatapi.com/v1/images/search");
  const results = await response.json();
  console.log(results[0].url);
}

getCatPicture();
```

- **`async`** before `function` marks it as asynchronous, which allows `await` inside it.
- **`response.json()`** reads the body of the response and parses it as JSON (like `JSON.parse`). Reading the body can also take time, so it *also* returns a promise, and you `await` it too.
- `results` is then a normal array, like the one you saw in the browser tab, and `results[0].url` is the picture's address.

**Paste that whole block into the console and run it.** You'll see a picture URL. Run `getCatPicture()` again: a different one.

(In the console, you can even use `await` directly, outside a function, to experiment. In your script file, it needs an `async` function.)

### 11.7 The response object

`fetch` gives you a **response object** with information about the response:

```js
response.ok       // true if the status is 200–299, false otherwise
response.status   // the status code, e.g. 200 or 404
response.json()   // a promise for the body, parsed from JSON
```

Here's a surprising thing: **`fetch` does not fail when the server answers with an error** like 404 or 500. As far as `fetch` is concerned, it asked and got an answer, so its job worked. It only fails (rejects) when there's no answer at all, for example when you're offline. So **you must check `response.ok` yourself.**

### 11.8 `throw`, and `try` / `catch` / `finally`

You learned `try`/`catch` in Lesson 9. With `await`, it catches failed promises too: if a promise you `await` is rejected, the `await` line throws an error, and JavaScript jumps into `catch`.

For a server error, where `fetch` didn't fail on its own, you can create an error yourself with **`throw`**:

```js
if (!response.ok) {
  throw new Error(`The server answered with status ${response.status}`);
}
```

- `new Error(message)` creates an error object with your message.
- `throw` "throws" it: the function stops right there, and JavaScript jumps to the nearest `catch`, exactly as if a built-in function had failed.

This way, *all* the problems (offline, server error, broken JSON) end up in the same `catch` block, and you handle them in one place.

**`finally`** is a third block you can add. It runs at the end **whether the `try` succeeded or not**:

```js
try {
  // the work
} catch (error) {
  // only if something failed
} finally {
  // always, at the end
}
```

It's perfect for clean-up that must always happen, like turning a button back on.

### 11.9 Loading states

While the request is running, the user should see that something is happening. Otherwise they'll click again and again, and start ten downloads. So:

- **Before** the request: disable the button and change its text to "Searching...".
- **After** the request (success *or* failure): enable it again and restore the text. That's the `finally` block.

### 11.10 The Network tab

In the DevTools, the **Network** tab lists every request your page makes. Click one to see its address, status code, and the response it got (under *Response* or *Preview*). When something goes wrong with a request, look here first.

> **CORS.** For security, browsers only let a page `fetch` from another website if that website allows it. If it doesn't, you'll see an error mentioning **CORS** in the console. The two APIs in this lesson allow it, so it won't happen here. But you may run into it if you try other APIs later. It's not a bug in your code: that API just isn't meant to be used directly from a browser.

---

## Part 2: Build it step by step

### Step 1: The button

In `index.html`, add the button to your toolbar (from Lesson 9):

```html
<div class="toolbar">
    <button class="findFriendButton">🔍 Find a new friend</button>
    <button class="resetButton">↺ Reset</button>
</div>
```

### Step 2: A list of names

New cats need names. Near the top of `script.js` (next to `patEmojis`):

```js
const catNames = ["Mochi", "Biscuit", "Luna", "Tiger", "Pumpkin", "Shadow", "Noodle", "Ziggy"];
```

Add as many as you like. You'll pick one with `randomItem` (from Lesson 4 / 8).

### Step 3: The async function, without error handling

Write the function in its simplest form first:

```js
async function findNewFriend() {
  const response = await fetch("https://api.thecatapi.com/v1/images/search");
  const results = await response.json();
  const name = randomItem(catNames);

  cats.push({
    id: `cat-${Date.now()}`,
    name: name,
    image: results[0].url,
    alt: `Picture of ${name}, a random cat from the internet`,
    description: "I'm new here! Will you be my friend?",
    friends: Math.floor(Math.random() * 100),
    isFriend: false,
  });

  saveCats();
  render();
}
```

- The first two lines are what you tried in the console.
- The new cat object is built just like in Lesson 10, with the picture's URL from the response.
- `Math.floor(Math.random() * 100)` gives a whole number from 0 to 99, so the new cat already has some friends.

### Step 4: Connect it to the button

```js
const findFriendButton = document.querySelector(".findFriendButton");
findFriendButton.addEventListener("click", findNewFriend);
```

Note: **`findNewFriend` without parentheses**. You hand the function over, and the browser calls it on each click (Lesson 1).

Save, refresh, click. After a moment, a new cat appears. Click a few more times. Open the Network tab and click again, to watch the request happen.

### Step 5: Loading state and error handling

Now make it robust. Wrap the work in `try`, add the loading state before it, the error handling in `catch`, and the clean-up in `finally`:

```js
async function findNewFriend() {
  findFriendButton.disabled = true;
  findFriendButton.textContent = "Searching...";

  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    if (!response.ok) {
      throw new Error(`The server answered with status ${response.status}`);
    }
    const results = await response.json();
    const name = randomItem(catNames);

    cats.push({
      // ...the same as in Step 3...
    });

    saveCats();
    render();
  } catch (error) {
    console.error(error);
    alert("Couldn't find a new friend. Check your internet connection and try again.");
  } finally {
    findFriendButton.disabled = false;
    findFriendButton.textContent = "🔍 Find a new friend";
  }
}
```

- `console.error` prints the details in red, for you, the programmer.
- `alert(message)` shows a simple message box, for the user. (Lesson 10's practice showed a nicer way: a message on the page.)

### Step 6: Test the failure case

You can't easily make the server fail, but you can make *your* side fail:

1. In the DevTools, open the **Network** tab.
2. Find the dropdown that says **No throttling**, and change it to **Offline**.
3. Click your button. You should see "Searching..." briefly, then the alert, and the button comes back.
4. Set it back to **No throttling**.

Also try **Slow 4G** (or "Slow 3G") in the same dropdown: you'll see the "Searching..." state for longer.

---

## Part 3: The finished code, explained

This is your **complete `script.js`** after all eleven lessons:

```js
// ================= Data =================
const defaultCats = [
  {
    id: "penny",
    name: "Penny",
    image: "profilePics/Penny.jpeg",
    alt: "Picture of a tortoise patterned cat",
    description: "I'm Penny and i have a very interesting fur pattern. I demand a lot of pats if we become friends. Also I like to sleep and don't recommend anyone bothering me when I sleep.",
    friends: 134,
    isFriend: false,
    sound: "sounds/penny.mp3",
  },
  {
    id: "fatty",
    name: "Fatty",
    image: "profilePics/Fatty.jpg",
    alt: "Picture of a fat cat",
    description: "A fat cat that likes to eat, come feed me.",
    friends: 12,
    isFriend: false,
    sound: "sounds/fatty.mp3",
  },
  {
    id: "manuel",
    name: "Manuel",
    image: "profilePics/Manuel.jpg",
    alt: "Picture of a maine coon cat",
    description: "I am a gentle giant but never leave me alone. Well you can leave me alone if you want but i will destroy your house.",
    friends: 40,
    isFriend: false,
    sound: "sounds/manuel.mp3",
  },
];

const patEmojis = ["😻", "💕", "✨", "😽"];
const catNames = ["Mochi", "Biscuit", "Luna", "Tiger", "Pumpkin", "Shadow", "Noodle", "Ziggy"];

// ================= Saving and loading (Lesson 9) =================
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

function saveCats() {
  localStorage.setItem("cats", JSON.stringify(cats));
}

const cats = loadCats();

// ================= Elements =================
const articlesSection = document.querySelector(".articles");
const lightboxContainer = document.querySelector(".lightboxes");
const resetButton = document.querySelector(".resetButton");
const addCatForm = document.querySelector(".addCatForm");
const findFriendButton = document.querySelector(".findFriendButton");

// ================= Helpers =================
function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// ================= Rendering: data → page (Lessons 7–8) =================
function cardHTML(cat) {
  const friendLabel = cat.isFriend
    ? `<span aria-hidden="true">💔</span> Unfriend`
    : `<span aria-hidden="true">🐈</span> Be Friends`;

  return `
    <article data-id="${escapeHTML(cat.id)}">
      <div class="profileCard">
        <div class="profilePic">
          <a href="#${escapeHTML(cat.id)}-lightbox">
            <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.alt)}">
          </a>
        </div>
        <div class="profileName">
          <h2 class="nameText">${escapeHTML(cat.name)}</h2>
        </div>
        <div class="profileDesc">
          <p class="profileText">${escapeHTML(cat.description)}</p>
        </div>
        <div class="friendCount">
          <p class="fCountText">${cat.friends} ${cat.friends === 1 ? "Friend" : "Friends"}</p>
        </div>
        <div class="profileButtons">
          <button class="friendsButton ${cat.isFriend ? "isFriend" : ""}">${friendLabel}</button>
          <button class="patButton"><span aria-hidden="true">😻</span> Send a headpat</button>
          <button class="meowButton"><span aria-hidden="true">🎧</span> Listen to my meow</button>
        </div>
      </div>
    </article>
  `;
}

function lightboxHTML(cat) {
  return `
    <a href="#" class="lightbox" id="${escapeHTML(cat.id)}-lightbox">
      <img src="${escapeHTML(cat.image)}" alt="Full size picture of ${escapeHTML(cat.name)}">
    </a>
  `;
}

function render() {
  articlesSection.innerHTML = cats.map(cardHTML).join("");
  lightboxContainer.innerHTML = cats.map(lightboxHTML).join("");
}

// ================= Actions =================
function toggleFriend(cat) {
  cat.isFriend = !cat.isFriend;
  cat.friends += cat.isFriend ? 1 : -1;
}

function sendHeadpat(article) {
  const emoji = document.createElement("span");
  emoji.textContent = randomItem(patEmojis);
  emoji.classList.add("patEmoji");
  emoji.style.left = `${Math.random() * 80 + 10}%`;
  article.querySelector(".profilePic").append(emoji);

  setTimeout(() => {
    emoji.remove();
  }, 1000);
}

function playMeow(cat) {
  if (cat.sound) {
    new Audio(cat.sound).play();
  } else {
    speechSynthesis.speak(new SpeechSynthesisUtterance("Meow!"));
  }
}

async function findNewFriend() {
  // Loading state: block double clicks and show that something is happening
  findFriendButton.disabled = true;
  findFriendButton.textContent = "Searching...";

  try {
    // Ask the API for a random cat; await pauses only this function
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    // fetch doesn't fail on server errors (404, 500...), so check ourselves
    if (!response.ok) {
      throw new Error(`The server answered with status ${response.status}`);
    }
    // The body is JSON like [{ "url": "https://..." }]
    const results = await response.json();
    const name = randomItem(catNames);

    cats.push({
      id: `cat-${Date.now()}`,
      name: name,
      image: results[0].url,
      alt: `Picture of ${name}, a random cat from the internet`,
      description: "I'm new here! Will you be my friend?",
      friends: Math.floor(Math.random() * 100),
      isFriend: false,
    });

    saveCats();
    render();
  } catch (error) {
    // Offline, server error, or broken JSON: all end up here
    console.error(error);
    alert("Couldn't find a new friend. Check your internet connection and try again.");
  } finally {
    // Runs after success AND after failure
    findFriendButton.disabled = false;
    findFriendButton.textContent = "🔍 Find a new friend";
  }
}

// ================= Events =================
// One listener for every card button (event delegation, Lesson 8)
articlesSection.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const article = button.closest("article");
  const cat = cats.find((c) => c.id === article.dataset.id);

  if (button.classList.contains("friendsButton")) {
    toggleFriend(cat);
    saveCats();
    render();
    document.querySelector(`[data-id="${cat.id}"] .friendsButton`).focus();
  } else if (button.classList.contains("patButton")) {
    sendHeadpat(article);
  } else if (button.classList.contains("meowButton")) {
    playMeow(cat);
  }
});

// Keyboard controls for the lightbox (Lesson 6)
document.addEventListener("keydown", (event) => {
  const lightboxIds = cats.map((cat) => `${cat.id}-lightbox`);
  const index = lightboxIds.indexOf(location.hash.slice(1));
  if (index === -1) return;

  if (event.key === "Escape") {
    location.hash = "";
  } else if (event.key === "ArrowRight") {
    location.hash = lightboxIds[(index + 1) % lightboxIds.length];
  } else if (event.key === "ArrowLeft") {
    location.hash = lightboxIds[(index - 1 + lightboxIds.length) % lightboxIds.length];
  }
});

// Reset (Lesson 9)
resetButton.addEventListener("click", () => {
  if (!confirm("Forget all friendships and start over?")) return;
  localStorage.removeItem("cats");
  location.reload();
});

// Add a cat with the form (Lesson 10)
addCatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(addCatForm);
  const name = data.get("name").trim();
  const image = data.get("image").trim();
  const description = data.get("description").trim();

  if (name === "" || description === "") return;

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
});

// Find a new friend online (Lesson 11)
findFriendButton.addEventListener("click", findNewFriend);

// ================= Start =================
render();
```

### What happens when you click "Find a new friend"

| Time | What happens |
|---|---|
| 0 ms | `findNewFriend` starts. The button is disabled and says "Searching...". `fetch` sends the request and returns a pending promise. `await` **pauses the function**. The browser is free: the page stays responsive. |
| ~200 ms | The response arrives (status 200). The function continues: `response.ok` is `true`. `response.json()` starts reading the body; `await` pauses again. |
| ~210 ms | The body is parsed into an array. A random name is picked, the new cat is pushed, saved and rendered: a new card appears. |
| ~210 ms | `finally` runs: the button is enabled again and gets its text back. |

**If you're offline:** at 0 ms, `fetch` can't reach the server, so its promise is rejected. The `await` line throws, JavaScript jumps into `catch` (the error is logged, and the alert is shown), and then `finally` restores the button.

---

## Common mistakes

**`SyntaxError: await is only valid in async functions and the top level bodies of modules`**
You used `await` in a function without `async` in front of it. Write `async function findNewFriend()`.

**`TypeError: response.json is not a function`**
You forgot `await` before `fetch`, so `response` is the *promise*, not the response.

**`TypeError: Cannot read properties of undefined (reading 'url')`**
You forgot `await` before `response.json()`, so `results` is a promise, and `results[0]` is `undefined`. Or the API returned something different from what you expected: `console.log(results)` to see.

**The button stays on "Searching..." forever after an error.**
The code that restores the button is inside `try` instead of `finally`, so it's skipped when something fails.

**Nothing happens on click, and the console shows that `findNewFriend` ran immediately when the page loaded.**
You wrote `addEventListener("click", findNewFriend())`, with parentheses. Remove them.

**An error mentioning `CORS` or `Access-Control-Allow-Origin`.**
You're using an API that doesn't allow requests from other websites' pages. Use an API that does, like the two in this lesson.

---

## Practice

### Practice 1: Real cat facts as descriptions

The API at **https://catfact.ninja/fact** returns a random cat fact, like this:

```json
{"fact":"Cats sleep 70% of their lives.","length":30}
```

Use a fact as the new cat's description.

<details>
<summary>Solution, explained</summary>

In `findNewFriend`, after reading the picture's results:

```js
    const factResponse = await fetch("https://catfact.ninja/fact");
    if (!factResponse.ok) {
      throw new Error(`The fact server answered with status ${factResponse.status}`);
    }
    const factData = await factResponse.json();
```

And in the new cat object:

```js
      description: factData.fact,
```

- This response is an **object**, not an array, so you read `factData.fact` directly, without `[0]`. Always look at what an API actually returns (in the browser or the Network tab) before writing code for it.
- The facts come from another website, so they're exactly the kind of data that must be escaped before going into `innerHTML`. Your `cardHTML` already does that since Lesson 10.
</details>

### Practice 2: Download both at the same time

With Practice 1, the code waits for the picture *and then* starts asking for the fact. But the two requests don't depend on each other, so they could run at the same time.

<details>
<summary>Hint</summary>

`Promise.all([promiseA, promiseB])` takes an array of promises, and returns one promise that is fulfilled when **all** of them are, with an array of all their values.
</details>

<details>
<summary>Solution, explained</summary>

```js
    const [imageResponse, factResponse] = await Promise.all([
      fetch("https://api.thecatapi.com/v1/images/search"),
      fetch("https://catfact.ninja/fact"),
    ]);

    if (!imageResponse.ok || !factResponse.ok) {
      throw new Error("One of the servers answered with an error");
    }

    const [images, factData] = await Promise.all([
      imageResponse.json(),
      factResponse.json(),
    ]);
```

- Both `fetch` calls run immediately, so both requests are sent at the same time. `Promise.all` gives you **one** promise that waits for both, and `await` waits for that. The total time is the time of the *slower* request, not of both added together.
- If either request fails, `Promise.all` fails too, and you end up in `catch`.
- **`const [a, b] = someArray`** is called **destructuring**: it takes the items out of the array and gives them names, in order. It's the same as `const a = someArray[0]; const b = someArray[1];`.
- The same trick is used again for the two `.json()` calls, which also run at the same time.

Then use `images[0].url` and `factData.fact` in the new cat.
</details>

### Practice 3: Don't let the fact ruin everything

With Practice 1 or 2, if the *fact* API is down but the picture works, no cat is added. Make it still add the cat, with your old fixed description as a fallback.

<details>
<summary>Solution, explained</summary>

Put the fact request in its own small `try`/`catch` inside `findNewFriend` (with the sequential version from Practice 1):

```js
    let description = "I'm new here! Will you be my friend?";
    try {
      const factResponse = await fetch("https://catfact.ninja/fact");
      if (factResponse.ok) {
        const factData = await factResponse.json();
        description = factData.fact;
      }
    } catch (error) {
      console.warn("No cat fact this time:", error);
    }
```

Then use `description: description,` in the new cat.

- `description` starts with the fallback text. It's a `let`, because it may be replaced.
- If the fact request works, the fact replaces the fallback.
- If it fails, the inner `catch` handles it, and the outer function carries on as if nothing happened. Only errors in the *picture* request still reach the outer `catch`.

Nested `try`/`catch` lets you decide which errors are serious (no picture = no cat) and which aren't (no fact = use a default).
</details>

---

## Check your understanding

<details>
<summary>1. Why doesn't JavaScript simply stop and wait for downloads?</summary>

The whole page would freeze while waiting: no clicks, scrolling or animations. Asynchronous code lets the page keep working while the download happens.
</details>

<details>
<summary>2. What does <code>fetch(url)</code> return, immediately?</summary>

A promise for the response. It's still pending at that moment; you need `await` to get the actual response.
</details>

<details>
<summary>3. Does <code>await</code> freeze the page?</summary>

No. It only pauses the `async` function it's in. The rest of the page keeps working, and the function continues when the promise is done.
</details>

<details>
<summary>4. The server answers with status 500. Does <code>fetch</code> fail?</summary>

No. `fetch` only fails if there's no response at all (like being offline). For server errors, you have to check `response.ok` (or `response.status`) yourself.
</details>

<details>
<summary>5. When does a <code>finally</code> block run?</summary>

Always, at the end: after the `try` finished successfully, and also after an error was caught.
</details>

---

## Your code at the end of this lesson

The complete `script.js` is in [Part 3](#part-3-the-finished-code-explained). Your toolbar in `index.html` has the Find a new friend button.

Commit: `git add .` then `git commit -m "Lesson 11: find new friends online"`.

**You've now built a complete, data-driven web app with plain JavaScript.** 🎉

[Next: Lesson 12, Final challenges →](12-final-challenges.md)
