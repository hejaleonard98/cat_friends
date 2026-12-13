# Lesson 8: One source of truth

[← Lesson 7](07-cards-from-data.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 9 →](09-remember-friendships.md)

**What you'll build:** you'll rewrite the button code so that:

- the `cats` array is the **only** place where friend counts and friend status are stored, and
- **one** click listener handles every button on every card, including cards that are added later.

The page will look and behave the same as before, but the code underneath will be ready for Lessons 9–11.

**What you'll learn:** event bubbling and delegation, `event.target`, `closest`, `data-` attributes and `dataset`, `.find()`, the ternary operator, splitting code into small functions, and the "change the data, then render" pattern.

**Start from:** [your code at the end of Lesson 7](07-cards-from-data.md#your-code-at-the-end-of-this-lesson). Commit first; this is another refactor.

---

## Part 1: How it works

### 8.1 Two problems with the current code

**Problem 1: the same information is stored in two places.** Penny's friend count is in `cats[0].friends` (the data) *and* in a `friendCount` variable inside the forEach. When you click Be Friends, only the variable changes; `cats[0].friends` stays at 134. They've drifted apart, and if anything re-rendered the cards now, your friendship would vanish.

**Problem 2: listeners are only added once, when the page loads.** In Lessons 10 and 11, you'll add cats *after* the page has loaded. Their buttons would never get listeners. And whenever `render()` runs again, `innerHTML` throws away all the old buttons, together with their listeners, and creates new buttons without any.

### 8.2 The solution: change the data, then render

Almost every modern web app is built on one simple rule:

1. When something happens, **change the data**.
2. Then **render** the page again from the data.

Never change the page directly to show new information. The page is only a *picture* of the data. If you want a different picture, change the data and draw the picture again.

This way there's only one place where the truth is stored: the data. It's called the **single source of truth**. The page can't drift away from the data, because it's always rebuilt from it. (This is the core idea behind frameworks like React and Vue. When you learn one later, you'll recognise it.)

For the friend button, that means: click → change `cat.isFriend` and `cat.friends` in the data → call `render()` → the page shows the new state.

### 8.3 Events bubble up

When you click a button, the click doesn't only happen on the button. The browser first fires the click event on the button, and then on its parent, then on *that* element's parent, and so on, all the way up to `document`. This is called **bubbling**: the event rises up through the tree like a bubble in water.

```
document                  ← 6. ...and finally here
└── body                  ← 5. ...and here
    └── main              ← 4. ...and here
        └── section.articles   ← 3. ...and here
            └── article        ← 2. then here
                └── ...
                    └── button.friendsButton   ← 1. the click happens here first
```

So a click on *any* button in *any* card also reaches `section.articles`.

### 8.4 Event delegation: one listener for everything

That means you don't need a listener on every button. You can put **one** listener on the section that contains all the cards, and in it, work out which button was clicked. This is called **event delegation**: the section handles the clicks on behalf of its children.

Its big advantage: the section itself is never replaced by `render()`; only its *contents* are. So its one listener keeps working forever, for every card, including cards added later.

### 8.5 `event.target`: what exactly was clicked?

In the click handler, `event.target` is the element that was *actually* clicked: the innermost element under the mouse.

There's a catch. Your buttons contain a `<span>` with the emoji. If you click exactly on the emoji, `event.target` is the **span**, not the button. And if you click on the gaps between buttons, or on a card's description, `event.target` is something that isn't a button at all.

### 8.6 `closest`: walk up to the button

`element.closest(selector)` starts at the element and walks **up** the tree, through its parent, grandparent, and so on, and returns the first element that matches the selector. It checks the element itself first. If nothing matches all the way up, it returns `null`.

```js
event.target.closest("button")
```

- Clicked on the button itself → the button matches immediately.
- Clicked on the emoji span → the span isn't a button, but its parent is → the button.
- Clicked on the description → nothing above it is a button → `null`.

That's exactly what you need. And once you have the button, `closest` also finds the card it belongs to:

```js
button.closest("article")   // the <article> around this button
```

### 8.7 `data-` attributes and `dataset`

In Lesson 7 you gave each article a `data-id` attribute: `<article data-id="penny">`. You can invent any attribute whose name starts with **`data-`**, and use it to store your own information in the HTML. The browser ignores it, but JavaScript can read it through **`dataset`**:

```js
article.dataset.id    // "penny"
```

The `data-` part is dropped. Names with more dashes become camelCase: `data-cat-name` is read as `dataset.catName`.

This is how a clicked button knows which cat it belongs to: button → `closest("article")` → `dataset.id` → `"penny"`.

### 8.8 `.find()`: get the object from the array

You have the id `"penny"`, but you want Penny's **object** from the `cats` array, so you can change its data. **`find`** searches an array:

```js
cats.find((cat) => cat.id === "penny")   // Penny's object
cats.find((cat) => cat.id === "garfield") // undefined
```

`find` calls your function for each item, in order. Your function answers a yes/no question about the item (here: "is this cat's id `"penny"`?"). As soon as it answers `true`, `find` stops and returns **that item**. If no item gets a `true`, it returns `undefined`.

The object you get is **not a copy**: it's the very same object that's in the array. So changing it changes the data:

```js
const cat = cats.find((c) => c.id === "penny");
cat.friends += 1;
cats[0].friends   // 135: it's the same object
```

### 8.9 The ternary operator: a short if/else that gives a value

You'll often need "this value if something is true, otherwise that value". You can write that with `if`/`else`, but there's a shorter way, the **ternary operator**:

```js
condition ? valueIfTrue : valueIfFalse
```

```js
const label = cat.isFriend ? "Unfriend" : "Be Friends";
```

Read it as a question: "is `cat.isFriend` true? If yes, `"Unfriend"`; otherwise, `"Be Friends"`." It's the same as:

```js
let label;
if (cat.isFriend) {
  label = "Unfriend";
} else {
  label = "Be Friends";
}
```

Its big advantage is that it's a *value*, so you can use it anywhere, even inside a template string:

```js
`${cat.friends} ${cat.friends === 1 ? "Friend" : "Friends"}`
```

Use it for short, simple choices. For anything longer, a normal `if`/`else` is easier to read.

### 8.10 Splitting the code into small functions

Your click handler will have three jobs: friends, headpats and meows. If all of that code is in one handler, it becomes long and hard to read. So each job gets its **own function with a clear name**:

```js
function toggleFriend(cat) { ... }
function sendHeadpat(article) { ... }
function playMeow(cat) { ... }
```

The click handler then only decides *which* function to call. Reading it is almost like reading English: "if the friend button was clicked, `toggleFriend`". Good function names are one of the best ways to make code easy to understand.

---

## Part 2: Build it step by step

### Step 1: Put all the cat information into the data

Add two keys to every cat object:

```js
    isFriend: false,
    sound: "sounds/penny.mp3",   // each cat's own file
```

Now everything about a cat is in one place. You can delete the `meowSounds` object.

### Step 2: The template uses the data

In `cardHTML`, the friend button and count must now show what the data says. At the start of the function (before the `return`), work out the button's label:

```js
  const friendLabel = cat.isFriend
    ? `<span aria-hidden="true">💔</span> Unfriend`
    : `<span aria-hidden="true">🐈</span> Be Friends`;
```

(The ternary is split over three lines to keep it readable; that's allowed.) This also brings back the `<span aria-hidden="true">` around the emoji, which Lesson 2's `textContent` had removed.

Then use it in the template, and add the `isFriend` class when needed:

```js
          <button class="friendsButton ${cat.isFriend ? "isFriend" : ""}">${friendLabel}</button>
```

When the cat is a friend, the class becomes `"friendsButton isFriend"`; otherwise it's `"friendsButton "` (the extra space doesn't matter).

And the count, with correct grammar:

```js
          <p class="fCountText">${cat.friends} ${cat.friends === 1 ? "Friend" : "Friends"}</p>
```

To test it: temporarily change Fatty's data to `isFriend: true` and refresh. His button should be green and say Unfriend. Change it back afterwards.

### Step 3: The three action functions

Below `render`, add three functions. Each one does one job.

**Friends.** This one only changes data:

```js
function toggleFriend(cat) {
  cat.isFriend = !cat.isFriend;
  cat.friends += cat.isFriend ? 1 : -1;
}
```

First flip `isFriend`. Then, if the cat is *now* a friend, add 1, otherwise add -1 (which is the same as subtracting 1).

**Headpats.** This is your Lesson 4 code, moved into a function. It gets the card's `article` element, so it can find the picture inside it:

```js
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
```

It uses `randomItem` and `patEmojis` from the Lesson 4 practice. If you skipped it, add this at the top of the file (and read [the explanation in Lesson 4](04-headpats.md#practice-1-a-random-emoji-every-time)), or simply use `"😻"` instead:

```js
const patEmojis = ["😻", "💕", "✨", "😽"];

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}
```

**Meows.** It plays the cat's own sound:

```js
function playMeow(cat) {
  const meow = new Audio(cat.sound);
  meow.play();
}
```

This creates a new player on every click, instead of one per card when the page loads. That's simpler here, because cards are rebuilt all the time, and a new player always starts at the beginning, so you don't need `currentTime = 0`.

(If you're using the browser voice instead of sound files, put the `speechSynthesis` line from Lesson 5 in this function instead. Lesson 10 shows how to support both.)

### Step 4: Delete the forEach

Delete the whole `const cards = ...` and `cards.forEach(...)` block. All its jobs are now in the three functions.

**This is important:** if you keep the old forEach *and* add the new listener, every friend click is handled twice: once by the old code and once by the new. Two toggles cancel each other out, so the button seems to do nothing.

### Step 5: One listener for all the buttons

Add this after the functions:

```js
articlesSection.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;   // the click wasn't on (or inside) a button

  const article = button.closest("article");
  const cat = cats.find((c) => c.id === article.dataset.id);

  if (button.classList.contains("friendsButton")) {
    toggleFriend(cat);
    render();
  } else if (button.classList.contains("patButton")) {
    sendHeadpat(article);
  } else if (button.classList.contains("meowButton")) {
    playMeow(cat);
  }
});
```

`if (!button) return;`: when `closest` finds no button, `button` is `null`. `!null` is `true` (JavaScript treats `null` as "false-ish" in conditions), so the function stops there.

The parameter in `find` is called `c` instead of `cat`, because the name `cat` is being used for the result on the same line. Using the same name for both would be confusing.

Save, refresh, and test all three buttons on every card.

### Step 6: Keep the keyboard focus

Try using only the keyboard: press **Tab** until a Be Friends button is highlighted (the orange outline from your CSS), and press **Enter**. It works, but the highlight disappears, and the next Tab starts from the top of the page. That's because `render()` replaced the button you were on with a brand-new one.

For keyboard users (and people using screen readers), that's very annoying. Fix it by moving the focus to the new button after rendering. In the friend branch:

```js
    toggleFriend(cat);
    render();
    document.querySelector(`[data-id="${cat.id}"] .friendsButton`).focus();
```

- `` `[data-id="${cat.id}"] .friendsButton` `` builds a CSS selector like `[data-id="penny"] .friendsButton`: "the `.friendsButton` inside the element whose `data-id` is `penny`". Square brackets in CSS select by attribute.
- `.focus()` moves the keyboard focus to that element.

### Step 7: Update the keyboard code

In your Lesson 6 keyboard code, move the `lightboxIds` line *inside* the listener:

```js
document.addEventListener("keydown", (event) => {
  const lightboxIds = cats.map((cat) => `${cat.id}-lightbox`);
  // ...the rest stays the same
});
```

Then it's rebuilt from the data on every key press, so it always includes cats that were added after the page loaded.

---

## Part 3: The finished code, explained

This is your complete `script.js` now:

```js
// ================= Data =================
const cats = [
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

// ================= Elements =================
const articlesSection = document.querySelector(".articles");
const lightboxContainer = document.querySelector(".lightboxes");

// ================= Helpers =================
// Returns a random item from any array
function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// ================= Rendering: data → page =================
function cardHTML(cat) {
  const friendLabel = cat.isFriend
    ? `<span aria-hidden="true">💔</span> Unfriend`
    : `<span aria-hidden="true">🐈</span> Be Friends`;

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
    <a href="#" class="lightbox" id="${cat.id}-lightbox">
      <img src="${cat.image}" alt="Full size picture of ${cat.name}">
    </a>
  `;
}

function render() {
  articlesSection.innerHTML = cats.map(cardHTML).join("");
  lightboxContainer.innerHTML = cats.map(lightboxHTML).join("");
}

// ================= Actions =================
// Changes only the data. render() shows the result.
function toggleFriend(cat) {
  cat.isFriend = !cat.isFriend;
  cat.friends += cat.isFriend ? 1 : -1;
}

// A floating emoji over the picture of this card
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
  const meow = new Audio(cat.sound);
  meow.play();
}

// ================= Events =================
// ONE listener for every button in every card (event delegation)
articlesSection.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const article = button.closest("article");
  const cat = cats.find((c) => c.id === article.dataset.id);

  if (button.classList.contains("friendsButton")) {
    toggleFriend(cat);
    render();
    // render() replaced the button, so give the keyboard focus back to the new one
    document.querySelector(`[data-id="${cat.id}"] .friendsButton`).focus();
  } else if (button.classList.contains("patButton")) {
    sendHeadpat(article);
  } else if (button.classList.contains("meowButton")) {
    playMeow(cat);
  }
});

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

// ================= Start =================
render();
```

`render()` is now called at the very end. That's fine: the functions above have all been defined by then, and nothing needs to search for cards before the first render any more, because the click listener is on the section, which always exists.

### What happens when you click Fatty's Be Friends button (on the emoji)

1. The click happens on the `<span>` inside Fatty's friend button. It bubbles up to `section.articles`, and your listener runs.
2. `event.target` is the span. `.closest("button")` walks up from the span and finds Fatty's friend button.
3. `button.closest("article")` finds Fatty's `<article data-id="fatty">`.
4. `article.dataset.id` is `"fatty"`. `cats.find(...)` returns Fatty's object from the array.
5. The button has the class `friendsButton`, so `toggleFriend(fatty)` runs: `isFriend` becomes `true`, and `friends` goes from 12 to 13. **Only the data changed.**
6. `render()` rebuilds every card from the data. Fatty's card now says "13 Friends", with a green "💔 Unfriend" button.
7. The focus moves to Fatty's new friend button.

### What happens when you click Penny's headpat button

1–4. The same: the listener finds the button, Penny's article, and Penny's object.
5. The button has the class `patButton`, so `sendHeadpat(article)` runs with Penny's article, and the emoji floats over her picture.

No `render()` here: a headpat doesn't change any data, it's just a visual effect.

### What happens when you click a description

`event.target` is the `<p>`. Nothing above it is a button, so `closest("button")` returns `null`, and the listener returns at line 3. Nothing happens.

---

## Common mistakes

**The friend button seems to do nothing.**
The old forEach code is still there, so every click toggles twice (once in the old code and once in the new), which cancels out. Delete the forEach.

**`TypeError: Cannot read properties of null (reading 'closest')`** when you click between buttons or on a description.
The `if (!button) return;` line is missing, so the code continues with `button` being `null`.

**`TypeError: Cannot read properties of undefined (reading 'isFriend')`**
`find` returned `undefined`: no cat's `id` matched the article's `data-id`. Check that the template has `data-id="${cat.id}"` on the `<article>`, and that every cat has an `id`.

**The data changes (check with `console.log(cats)`), but the page doesn't.**
You forgot to call `render()` after changing the data.

**Clicking a pat button rebuilds the whole page and the emoji doesn't appear.**
You called `render()` in the headpat branch. Rendering replaces the card (and the picture the emoji was in) right after the emoji was added. Only call `render()` when the *data* changed.

**`TypeError: Cannot read properties of null (reading 'focus')`**
The selector in the focus line found nothing. Check the backticks, quotes and brackets: `` `[data-id="${cat.id}"] .friendsButton` ``.

---

## Practice

### Practice 1: "Unfriend all" button

Add a button at the top of the page that unfriends every cat at once.

<details>
<summary>Hint</summary>

Loop over the data with `forEach`. For every cat that's a friend, use the function you already have. Then render once.
</details>

<details>
<summary>Solution, explained</summary>

In `index.html`, add a button inside `<main>`, before the section:

```html
<button class="unfriendAllButton">💔 Unfriend all</button>
```

In `script.js`:

```js
const unfriendAllButton = document.querySelector(".unfriendAllButton");

unfriendAllButton.addEventListener("click", () => {
  cats.forEach((cat) => {
    if (cat.isFriend) {
      toggleFriend(cat);
    }
  });
  render();
});
```

- The button is outside `.articles`, so it needs its own listener; the delegated one only hears clicks inside the section.
- You **reuse** `toggleFriend`, so the counting logic is only written in one place.
- `render()` is called **once** at the end, after all the data has changed, rather than once per cat.

This is the payoff of "change the data, then render": you don't need to know which elements to change on the page. Change the data any way you like, call `render()`, and the page is right.
</details>

### Practice 2: Count headpats in the data

Store how many headpats each cat has received in the data (`pats: 0`), and show "Patted 3 times" on each card (only once it has been patted at least once).

<details>
<summary>Solution, explained</summary>

Add `pats: 0,` to every cat in the data.

In the click handler's pat branch:

```js
  } else if (button.classList.contains("patButton")) {
    cat.pats += 1;
    render();
    sendHeadpat(document.querySelector(`[data-id="${cat.id}"]`));
  }
```

Notice the order: **first** render (so the count updates), **then** send the headpat into the **new** article. If you sent the headpat into the old `article` and then rendered, the render would immediately throw away the card with the emoji in it. That's why `sendHeadpat` gets a freshly found article here.

In `cardHTML`, under the friend count:

```js
          ${cat.pats > 0 ? `<p class="fCountText">Patted ${cat.pats} times</p>` : ""}
```

This is a ternary inside a template string, with another template string inside it. If the cat has been patted, it inserts a paragraph; otherwise an empty string, which inserts nothing.

(Rendering on a headpat also replaces the pat button, so add the same `.focus()` trick as in the friend branch if you want keyboard users to keep their place.)
</details>

---

## Check your understanding

<details>
<summary>1. What does "single source of truth" mean in this project?</summary>

The `cats` array is the only place where the state (friend counts, friend status) is stored. The page is always rebuilt from it, and never changed directly to show new information.
</details>

<details>
<summary>2. Why does one listener on <code>.articles</code> hear clicks on every button?</summary>

Because of bubbling: a click event travels up from the clicked element through all its ancestors, and `.articles` is an ancestor of every button.
</details>

<details>
<summary>3. Why use <code>event.target.closest("button")</code> instead of just <code>event.target</code>?</summary>

`event.target` may be the emoji span inside the button, or something that isn't a button. `closest("button")` walks up to the button itself, or gives `null` if the click wasn't inside a button.
</details>

<details>
<summary>4. What is <code>5 > 3 ? "yes" : "no"</code>?</summary>

`"yes"`.
</details>

<details>
<summary>5. Why does delegation keep working after <code>render()</code>, when the old forEach listeners didn't?</summary>

`render()` replaces the *contents* of `.articles`, so listeners on the old buttons are lost. The listener on `.articles` itself is never replaced, so it keeps working.
</details>

---

## Your code at the end of this lesson

The complete `script.js` is in [Part 3](#part-3-the-finished-code-explained) above.

Commit: `git add .` then `git commit -m "Lesson 8: event delegation and render"`.

[Next: Lesson 9, Remember friendships →](09-remember-friendships.md)
