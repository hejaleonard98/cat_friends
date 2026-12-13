# Lesson 4: Floating headpats

[← Lesson 3](03-every-card.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 5 →](05-meows.md)

**What you'll build:** clicking **Send a headpat** makes a 😻 appear on the cat's picture at a random spot, float upwards, grow, fade out, and disappear.

**What you'll learn:** creating new elements, adding them to the page and removing them, changing a single style, random numbers, `setTimeout`, and CSS animations with `@keyframes`.

**Start from:** [your code at the end of Lesson 3](03-every-card.md#your-code-at-the-end-of-this-lesson).

---

## Part 1: How it works

### 4.1 The plan

So far you've only changed elements that were already in your HTML. This time you'll **create a brand-new element** every time the pat button is clicked:

1. Create a `<span>` with an emoji in it.
2. Put it on top of the cat's picture, at a random spot.
3. A CSS animation makes it float up and fade out.
4. When the animation is done, remove the span from the page.

### 4.2 Creating an element: `document.createElement`

```js
const emoji = document.createElement("span");
```

This creates a new, empty `<span>` element and stores it in `emoji`. Its argument is the tag name, without the `< >`: `"span"`, `"p"`, `"div"`, `"img"`...

**The new element is not on the page yet.** It exists only in memory, like a sticker you've printed but haven't stuck anywhere. You can set it up first:

```js
emoji.textContent = "😻";          // <span>😻</span>
emoji.classList.add("patEmoji");   // <span class="patEmoji">😻</span>
```

### 4.3 Adding it to the page: `append`

```js
someElement.append(emoji);
```

`append` puts the element **inside** `someElement`, **at the end** (after any children it already has). Now it's part of the DOM, so the browser shows it. There's also `prepend`, which puts it at the beginning instead.

An element can only be in one place at a time. If you `append` an element that's already on the page somewhere else, it *moves* there.

### 4.4 Removing it: `remove`

```js
emoji.remove();
```

This takes the element out of the page. It's gone from the screen and from the DOM.

This matters: each click creates a new span. If you never removed them, then after 100 pats there would be 100 invisible spans piled up on the picture.

### 4.5 Changing one style: `element.style`

```js
emoji.style.left = "50%";
```

Every element has a `style` object, and its properties are CSS properties. Setting one is like writing `style="left: 50%"` on the element in the HTML.

Two rules:

- **The value is a string, and it needs its unit**, just like in CSS: `"50%"`, `"20px"`. A plain number like `50` is ignored.
- **CSS property names with dashes become camelCase**, because a `-` isn't allowed in JavaScript names: `background-color` → `style.backgroundColor`, `font-size` → `style.fontSize`.

When should you use `style` instead of a class? Use classes for normal styling (Lesson 3), and `style` only for values that JavaScript *calculates*, like this random position, which you couldn't write in advance in the CSS file.

### 4.6 Random numbers: `Math.random` and `Math.floor`

`Math` is a built-in object full of maths functions.

**`Math.random()`** gives a random decimal number from 0 up to, but never quite reaching, 1. Every call gives a new one. Run it a few times in the console:

```js
Math.random()   // 0.7311...
Math.random()   // 0.0582...
```

To get a random number in a different range, **multiply** to change how wide the range is, then **add** to move where it starts:

```js
Math.random() * 80        // somewhere from 0 to 80
Math.random() * 80 + 10   // somewhere from 10 to 90
```

The general formula for a random number between `min` and `max` is `Math.random() * (max - min) + min`.

**`Math.floor(x)`** rounds *down* to a whole number: `Math.floor(4.9)` is `4`, `Math.floor(0.2)` is `0`. You'll need it in the practice, for picking a random item from a list:

```js
Math.floor(Math.random() * 3)   // 0, 1 or 2, each equally likely
```

### 4.7 Doing something later: `setTimeout`

```js
setTimeout(() => {
  console.log("One second later!");
}, 1000);
```

`setTimeout` takes two arguments: a function (another callback), and a delay in **milliseconds** (1000 ms = 1 second). It waits for that long, then calls your function once.

Just like `addEventListener`, **`setTimeout` doesn't wait itself**: it only *schedules* the function, and your code carries on immediately. Try this in the console and look at the order of the messages:

```js
console.log("A");
setTimeout(() => console.log("B"), 1000);
console.log("C");
```

It prints `A`, then `C` straight away, and `B` one second later. (`() => console.log("B")` is an arrow function without curly braces. For a function with only one line, you can leave the braces out.)

### 4.8 CSS animations with `@keyframes`

The animation itself is pure CSS. JavaScript only creates the element; CSS makes it move.

```css
@keyframes floatUp {
    from { transform: translateY(0) scale(1); opacity: 1; }
    to   { transform: translateY(-150px) scale(1.5); opacity: 0; }
}
```

- **`@keyframes floatUp`** defines an animation and gives it a name.
- **`from`** is how the element looks at the start: in its normal position (`translateY(0)`), normal size (`scale(1)`), fully visible (`opacity: 1`).
- **`to`** is how it looks at the end: 150px higher (`translateY(-150px)`, negative means up), 1.5 times bigger, and fully transparent.
- The browser smoothly fills in everything in between.

Then you play the animation on an element with the `animation` property:

```css
animation: floatUp 1s ease-out forwards;
```

- **`floatUp`**: which animation to play.
- **`1s`**: it takes one second.
- **`ease-out`**: it starts fast and slows down at the end, which looks more natural than a constant speed.
- **`forwards`**: when it ends, keep the `to` state (invisible). Without it, the emoji would jump back to visible for a moment before JavaScript removed it.

The animation starts as soon as the element appears on the page, so you don't need any JavaScript to start it.

### 4.9 Positioning the emoji over the picture

```css
.profilePic {
    position: relative;
}

.patEmoji {
    position: absolute;
    bottom: 20px;
    ...
}
```

- **`position: absolute`** takes the emoji out of the normal flow of the page and places it with `top`/`bottom`/`left`/`right`. Here it sits 20px above the bottom, and JavaScript sets `left`.
- But measured from *what*? From the nearest parent that has a `position` set. That's why **`.profilePic` gets `position: relative`**: it doesn't move the picture at all, but it makes the emoji's `bottom` and `left` measured from the picture's box.
- **`pointer-events: none`** makes the emoji "invisible to the mouse": clicks go straight through it to the picture underneath. Without it, clicking where an emoji is floating wouldn't open the lightbox.

---

## Part 2: Build it step by step

### Step 1: Add the CSS

Add this to the end of `style.css`:

```css
.profilePic {
    position: relative;
}

.patEmoji {
    position: absolute;
    bottom: 20px;
    font-size: 40px;
    pointer-events: none;
    animation: floatUp 1s ease-out forwards;
}

@keyframes floatUp {
    from { transform: translateY(0) scale(1); opacity: 1; }
    to   { transform: translateY(-150px) scale(1.5); opacity: 0; }
}
```

### Step 2: Find the pat button and the picture

The headpat code goes **inside your forEach**, after the friend button code (before the forEach's closing `});`), so it runs for every card. First, find the two elements you need inside this card:

```js
  const patButton = card.querySelector(".patButton");
  const pic = card.querySelector(".profilePic");
```

### Step 3: Create an emoji on click

```js
  patButton.addEventListener("click", () => {
    const emoji = document.createElement("span");
    emoji.textContent = "😻";
    emoji.classList.add("patEmoji");
    pic.append(emoji);
  });
```

Save, refresh, and click a pat button. The emoji should float up from the left edge of the picture. (It's at the left because you haven't set `left` yet.)

Open the Elements tab and look inside that card's `div.profilePic`: there's a new `<span class="patEmoji">😻</span>` for every click. They're invisible after their animation, but they're still there.

### Step 4: Random position

Before the `append` line, add:

```js
    emoji.style.left = `${Math.random() * 80 + 10}%`;
```

`Math.random() * 80 + 10` gives a number between 10 and 90, and the template string adds `%` to it, for example `"47.3%"`. That keeps the emoji away from the very edges. Click a few times: each emoji appears at a different spot.

### Step 5: Clean up after one second

After the `append` line, add:

```js
    setTimeout(() => {
      emoji.remove();
    }, 1000);
```

The animation takes 1 second (`1s` in the CSS), so after 1000 ms the emoji has faded out and can be removed. Click the pat button 20 times quickly and watch the Elements tab: the spans appear and disappear.

---

## Part 3: The finished code, explained

This is the new part, inside the forEach:

```js
  // ----- Headpats -----
  const patButton = card.querySelector(".patButton");
  const pic = card.querySelector(".profilePic");

  patButton.addEventListener("click", () => {
    // 1. Create a new <span> (not on the page yet)
    const emoji = document.createElement("span");
    emoji.textContent = "😻";
    emoji.classList.add("patEmoji");          // the CSS for this class starts the animation

    // 2. Put it at a random horizontal spot, between 10% and 90%
    emoji.style.left = `${Math.random() * 80 + 10}%`;

    // 3. Add it to the picture: now it's visible and the animation starts
    pic.append(emoji);

    // 4. One second later (when the animation has ended), remove it
    setTimeout(() => {
      emoji.remove();
    }, 1000);
  });
```

### What happens, in order

**When you click a pat button:**

| Time | What happens |
|---|---|
| 0 ms | Your click function runs. It creates a span, sets its text, class and `left`, and appends it to this card's picture. It schedules the removal for 1000 ms later, and ends. |
| 0 – 1000 ms | The CSS animation plays: the emoji moves up, grows and fades. No JavaScript is running during this. |
| 1000 ms | The browser calls your `setTimeout` function, which removes the span. |

**What if you click three times quickly?** Every click runs the click function again, and every run creates its *own* `emoji` variable holding its *own* span (a closure again, like in Lesson 3). So three spans float up at the same time, each with its own removal timer, and each timer removes exactly its own span.

---

## Common mistakes

**The emoji appears at the bottom of the page, or in a strange place.**
`.profilePic` is missing `position: relative`, so the emoji is positioned relative to something else (or the whole page).

**The emoji appears but doesn't move.**
The animation name in `animation:` doesn't match the `@keyframes` name exactly (it's case-sensitive), or the class name in JavaScript doesn't match the CSS.

**All the emojis appear in the same place.**
`style.left` isn't working. Check that the value has a unit: `` `${...}%` ``. A plain number is ignored by the browser.

**The emoji flashes back for a moment before it disappears.**
`forwards` is missing from the `animation` property, so the element returns to its starting state when the animation ends.

**Clicking the picture doesn't open the lightbox while an emoji is over it.**
`pointer-events: none` is missing on `.patEmoji`.

**`ReferenceError: pic is not defined`**
You wrote the click function outside the forEach, where the `pic` variable doesn't exist. Everything for one card belongs inside the forEach.

---

## Practice

### Practice 1: A random emoji every time

Instead of always 😻, choose randomly from 😻, 💕, ✨ and 😽.

<details>
<summary>Hint</summary>

Put the emojis in a list: `["😻", "💕", "✨", "😽"]`. A list written with square brackets like this is called an **array**, and it works like the lists you've seen: `[0]`, `[1]`... and `.length`. (Lesson 6 explains arrays properly.) You need a random index between 0 and `length - 1`.
</details>

<details>
<summary>Solution, explained</summary>

At the **top** of `script.js`, outside the forEach:

```js
const patEmojis = ["😻", "💕", "✨", "😽"];

function randomItem(list) {
  const randomIndex = Math.floor(Math.random() * list.length);
  return list[randomIndex];
}
```

And in the click function, replace the `textContent` line:

```js
    emoji.textContent = randomItem(patEmojis);
```

How it works:

- `patEmojis` is an array with 4 items, at indexes 0 to 3.
- `randomItem` is your own function, with a **parameter** called `list`. When you call `randomItem(patEmojis)`, the `list` parameter holds the `patEmojis` array.
- `Math.random() * list.length` is a decimal from 0 to just under 4. `Math.floor` rounds it down to 0, 1, 2 or 3: always a valid index, each equally likely.
- **`return`** hands a value back to whoever called the function and ends the function. So `randomItem(patEmojis)` is *replaced by* the random emoji, and that's what gets assigned to `emoji.textContent`.

Because `randomItem` takes any list, you can reuse it for anything random later. You'll use it again in Lessons 8 and 11.
</details>

### Practice 2: Count pats per cat

Under the friend count, show "Patted 3 times" (updating on every pat). Each cat has its own number.

<details>
<summary>Solution, explained</summary>

In each card, you need somewhere to show the number. Instead of editing the HTML three times, create the paragraph with JavaScript, inside the forEach:

```js
  let pats = 0;
  const patText = document.createElement("p");
  patText.classList.add("fCountText");   // reuse the grey italic style of the friend count
  card.querySelector(".friendCount").append(patText);
```

And inside the pat click function:

```js
    pats += 1;
    patText.textContent = `Patted ${pats} times`;
```

- `pats` is inside the forEach, so each card has its own (just like `friendCount`).
- The paragraph is created and appended **once per card** while the page loads, but its text only gets set when the cat is first patted. Until then it's empty, so you see nothing.
</details>

### Practice 3: Remove the emoji when the animation ends

Instead of `setTimeout` with 1000 ms, remove the emoji exactly when its CSS animation finishes. Then, if you change the animation to `2s` in the CSS, you don't have to update the JavaScript too.

<details>
<summary>Solution, explained</summary>

Replace the `setTimeout` part with:

```js
    emoji.addEventListener("animationend", () => {
      emoji.remove();
    });
```

`"animationend"` is an event, like `"click"`: the browser fires it on an element when its CSS animation finishes. Now the timing lives in only one place, the CSS.
</details>

---

## Check your understanding

<details>
<summary>1. After <code>document.createElement("span")</code>, can you see the span on the page?</summary>

No. It exists only in memory until you put it on the page with something like `append`.
</details>

<details>
<summary>2. What range of numbers can <code>Math.random() * 50 + 25</code> give?</summary>

From 25 up to (just under) 75. `* 50` makes the range 50 wide, and `+ 25` moves its start to 25.
</details>

<details>
<summary>3. In what order do the messages appear: <code>console.log(1); setTimeout(() => console.log(2), 0); console.log(3);</code>?</summary>

1, 3, 2. Even with a delay of 0, `setTimeout` only schedules its function to run after the current code has finished.
</details>

<details>
<summary>4. Why does <code>.profilePic</code> need <code>position: relative</code>?</summary>

An absolutely positioned element is placed relative to its nearest positioned ancestor. `position: relative` on `.profilePic` makes the emoji's `bottom` and `left` measured from the picture's box.
</details>

<details>
<summary>5. Why do you need to remove the emoji at all, if it's invisible after the animation?</summary>

Invisible elements are still in the DOM. Every pat would add another one, and they'd pile up forever, using memory and cluttering the page.
</details>

---

## Your code at the end of this lesson

```js
const cards = document.querySelectorAll(".profileCard");

cards.forEach((card) => {
  // ----- Friends -----
  const friendButton = card.querySelector(".friendsButton");
  const countText = card.querySelector(".fCountText");

  let friendCount = parseInt(countText.textContent);
  let isFriend = false;

  friendButton.addEventListener("click", () => {
    if (isFriend) {
      friendCount -= 1;
      friendButton.textContent = "🐈 Be Friends";
    } else {
      friendCount += 1;
      friendButton.textContent = "💔 Unfriend";
    }

    isFriend = !isFriend;
    countText.textContent = `${friendCount} Friends`;
    friendButton.classList.toggle("isFriend", isFriend);
  });

  // ----- Headpats -----
  const patButton = card.querySelector(".patButton");
  const pic = card.querySelector(".profilePic");

  patButton.addEventListener("click", () => {
    const emoji = document.createElement("span");
    emoji.textContent = "😻";
    emoji.classList.add("patEmoji");
    emoji.style.left = `${Math.random() * 80 + 10}%`;
    pic.append(emoji);

    setTimeout(() => {
      emoji.remove();
    }, 1000);
  });
});
```

(If you did Practice 1, you also have `patEmojis` and `randomItem` at the top, and use `randomItem(patEmojis)` for the text.)

Commit: `git add .` then `git commit -m "Lesson 4: floating headpats"`.

[Next: Lesson 5, Meows →](05-meows.md)
