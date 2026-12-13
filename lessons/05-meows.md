# Lesson 5: Meows

[← Lesson 4](04-headpats.md) · [Back to the lesson list](../JS_LESSONS.md) · [Next: Lesson 6 →](06-keyboard.md)

**What you'll build:** clicking **Listen to my meow** plays a meow sound, and each cat has its own.

**What you'll learn:** objects, keys and values, dot notation vs. bracket notation, `undefined`, the `new` keyword, and playing sounds with `Audio`.

**Start from:** [your code at the end of Lesson 4](04-headpats.md#your-code-at-the-end-of-this-lesson).

---

## Get some sounds first

Create a folder called **`sounds`** next to `index.html`, and put 2–3 short meow sound files in it. Name them after the cats, all lowercase: `penny.mp3`, `fatty.mp3`, `manuel.mp3`.

Where to get them:
- Free sound effect sites, such as Pixabay: search for "meow sound effect" and download a few MP3s.
- Record a real cat with your phone.
- If you only find one sound you like, that's fine: use the same file three times (or see Practice 1).

Short clips (1–2 seconds) work best.

> **No sound files at all?** You can do the whole lesson with the browser's built-in voice instead. Wherever the lesson plays a sound, use this line, which makes the computer *say* "meow":
>
> ```js
> speechSynthesis.speak(new SpeechSynthesisUtterance("Meow!"));
> ```

---

## Part 1: How it works

### 5.1 The problem

Each card has to play a *different* file. Inside the forEach, you know which card you're on, and you can read the cat's name from it. What you need is a way to **look up** "for this name, which file?". That's what objects are good at.

### 5.2 Objects: values with names

An **object** groups several values together, and gives each one a name:

```js
const penny = {
  name: "Penny",
  friends: 134,
  likesSleeping: true,
};
```

- The curly braces `{ }` create the object. (These are the same characters as a function's body, but here they come after `=`, so JavaScript knows it's an object.)
- Inside are **key: value** pairs, separated by commas. The **key** is the name (`name`, `friends`, `likesSleeping`), and the **value** can be anything: a string, a number, a boolean, a list, even another object.
- The comma after the last pair is optional, but it makes adding new lines easier, so many programmers always write it.

Objects are how JavaScript describes *things*. You've used them all along: every element is an object (with keys like `textContent` and `classList`), and so are `console`, `document` and `Math`.

### 5.3 Reading and changing values: the dot

```js
penny.name              // "Penny"
penny.friends           // 134

penny.friends = 135;    // change a value
penny.friends += 1;     // 136
penny.color = "tortoiseshell";   // add a new key
```

You read and change values with a dot, just as you did with `button.textContent`. Assigning to a key that doesn't exist yet adds it.

Note that `penny` is a `const`, and yet you can change `penny.friends`. That's because `const` only stops you from putting a *different object* into the `penny` box. Changing what's *inside* the object is allowed.

### 5.4 Missing keys: `undefined`

```js
penny.age   // undefined
```

Asking for a key that doesn't exist isn't an error. You get **`undefined`**, which means "there's nothing here". But if you then try to use that nothing as something, you get an error:

```js
penny.owner.name   // TypeError: Cannot read properties of undefined (reading 'name')
```

You'll see "Cannot read properties of undefined" often. It means: something in your chain, before the dot, was `undefined`.

### 5.5 Bracket notation: when the key is in a variable

There's a second way to reach a value: brackets with the key as a **string**:

```js
penny["name"]      // "Penny", the same as penny.name
```

Why would you need that? Because inside the brackets you can put **any expression**, including a variable that *holds* the key:

```js
const key = "friends";
penny[key]     // 134: JavaScript uses the value of key, which is "friends"
penny.key      // undefined: this looks for a key literally called "key"
```

With the dot, the name after it is taken literally. With brackets, what's inside is *calculated first*.

### 5.6 Using an object as a lookup table

This is exactly what you need for the meows. Make an object whose **keys are cat names** and whose **values are file paths**:

```js
const meowSounds = {
  Penny: "sounds/penny.mp3",
  Fatty: "sounds/fatty.mp3",
  Manuel: "sounds/manuel.mp3",
};
```

Then, if a variable `name` contains a cat's name, `meowSounds[name]` gives you its file:

```js
const name = "Fatty";
meowSounds[name]       // "sounds/fatty.mp3"
meowSounds["Garfield"] // undefined (there's no such key)
```

The keys are case-sensitive: `meowSounds["fatty"]` is `undefined`, because the key is `Fatty`.

### 5.7 `new Audio`: a sound player object

```js
const meow = new Audio("sounds/penny.mp3");
```

- **`Audio`** is built into the browser. It's like an invisible `<audio>` element: an object that can load and play a sound file.
- **`new`** creates a new object from it. Think of `Audio` as a factory: `new Audio(...)` asks it to build you a brand-new sound player. Each call to `new Audio` gives you a separate player.
- The argument is the path to the file, relative to `index.html`, just like an `<img>`'s `src`.

A sound player has methods and properties to control it:

```js
meow.play();              // start playing
meow.pause();             // pause
meow.currentTime = 0;     // jump back to the start (in seconds)
meow.volume = 0.5;        // half volume (0 is silent, 1 is full)
meow.playbackRate = 0.7;  // play slower (and deeper); 2 is twice as fast
```

**Why rewind before playing?** `play()` continues from where the sound currently is. If you click while a meow is still playing, `play()` would do nothing visible; it's already playing. Setting `currentTime = 0` first restarts it from the beginning, so every click gives a fresh meow.

**Browsers block sounds that play by themselves.** To stop websites from blasting noise, a page can only play sound after the user has interacted with it (clicked, pressed a key...). Your sound plays inside a click handler, so that's no problem.

---

## Part 2: Build it step by step

### Step 1: The lookup table

At the **top** of `script.js`, above `const cards = ...`, add the `meowSounds` object from 5.6. Change the file names to match the files you actually have.

It goes outside the forEach because it's the same for every card. There's no need to create it three times.

Check that it works, in the console:

```js
meowSounds["Penny"]
```

### Step 2: Find the meow button and the cat's name

Inside the forEach, after the headpat code:

```js
  const meowButton = card.querySelector(".meowButton");
  const name = card.querySelector(".nameText").textContent;
```

The second line is a chain: find this card's `.nameText`, then take its text. So `name` is `"Penny"`, `"Fatty"` or `"Manuel"`, depending on which card this forEach call is handling.

### Step 3: Create this cat's sound player

```js
  const meow = new Audio(meowSounds[name]);
```

`meowSounds[name]` looks up this cat's file. That path goes to `new Audio`, which creates a player and starts loading the file. You create the player once per card, when the page loads, so it's ready when someone clicks.

### Step 4: Play it on click

```js
  meowButton.addEventListener("click", () => {
    meow.currentTime = 0;
    meow.play();
  });
```

Save, refresh, and click each meow button. Each cat should sound different (if you have different files).

---

## Part 3: The finished code, explained

At the top of the file:

```js
// Which sound file belongs to which cat (keys must match the names on the cards exactly)
const meowSounds = {
  Penny: "sounds/penny.mp3",
  Fatty: "sounds/fatty.mp3",
  Manuel: "sounds/manuel.mp3",
};
```

Inside the forEach:

```js
  // ----- Meow -----
  const meowButton = card.querySelector(".meowButton");
  const name = card.querySelector(".nameText").textContent;  // "Penny", "Fatty" or "Manuel"
  const meow = new Audio(meowSounds[name]);                    // this cat's own sound player

  meowButton.addEventListener("click", () => {
    meow.currentTime = 0;   // rewind, so quick repeated clicks restart the meow
    meow.play();
  });
```

### What happens, in order

**When the page loads,** for each card:

1. Find the card's meow button.
2. Read the card's name, for example `"Fatty"`.
3. `meowSounds["Fatty"]` → `"sounds/fatty.mp3"`.
4. `new Audio("sounds/fatty.mp3")` creates a player for that file, and the browser starts loading it in the background.
5. Register a click listener that remembers this card's `meow` player (a closure, like in the previous lessons).

**When you click Fatty's meow button:** his listener rewinds his player to 0 seconds and plays it.

---

## Common mistakes

**Nothing plays, and the console says something like `NotSupportedError` or "no supported source" / "failed to load".**
The browser couldn't find or read the file. Check:
- the folder name (`sounds`) and the file name, including upper and lower case and the extension (`.mp3` vs `.wav` vs `.m4a`);
- that the path is relative to `index.html`: `sounds/penny.mp3`, not `/sounds/penny.mp3` or `../sounds/penny.mp3`.

**One cat is silent, the others work.**
`meowSounds[name]` gave `undefined` for that cat. Probably the key doesn't match the name on the card exactly: `fatty` vs `Fatty`. Add `console.log(name, meowSounds[name]);` inside the forEach to see what's happening.

**You wrote `meowSounds.name` and every cat is silent.**
The dot takes `name` literally and looks for a key called "name", which doesn't exist. You need brackets: `meowSounds[name]`.

**Clicking quickly only plays the meow once.**
You forgot `meow.currentTime = 0;`, so `play()` does nothing while the sound is already playing.

**`SyntaxError: Unexpected identifier` near the object.**
A comma is missing between two key-value pairs.

---

## Practice

### Practice 1: One sound, three voices

Say you only have one meow file. Make each cat sound different by playing it at a different speed: Fatty slow and deep (0.7), Penny normal (1), Manuel a bit fast and high (1.3).

<details>
<summary>Hint</summary>

The values in an object can themselves be objects. Make each cat's value an object with two keys: the file and the speed.
</details>

<details>
<summary>Solution, explained</summary>

```js
const meowSounds = {
  Penny: { file: "sounds/meow.mp3", speed: 1 },
  Fatty: { file: "sounds/meow.mp3", speed: 0.7 },
  Manuel: { file: "sounds/meow.mp3", speed: 1.3 },
};
```

Inside the forEach:

```js
  const sound = meowSounds[name];        // e.g. { file: "sounds/meow.mp3", speed: 0.7 }
  const meow = new Audio(sound.file);
  meow.playbackRate = sound.speed;
```

- `meowSounds[name]` now gives you an **object**, not a string. That's called a *nested object*.
- You then read its keys with dots: `sound.file`, `sound.speed`.
- You could also chain it all in one go: `meowSounds[name].file`. Brackets for the part that comes from a variable, a dot for the fixed part.
</details>

### Practice 2: "Meowing..." while it plays

While the meow is playing, the button should say "🎧 Meowing..." and be disabled (unclickable). When the sound ends, it goes back to normal.

<details>
<summary>Hint</summary>

Buttons have a `disabled` property (`true` or `false`). Sound players fire an event called `"ended"` when they finish playing, and you can listen for it with `addEventListener`, just like a click.
</details>

<details>
<summary>Solution, explained</summary>

```js
  meowButton.addEventListener("click", () => {
    meow.currentTime = 0;
    meow.play();
    meowButton.disabled = true;
    meowButton.textContent = "🎧 Meowing...";
  });

  meow.addEventListener("ended", () => {
    meowButton.disabled = false;
    meowButton.textContent = "🎧 Listen to my meow";
  });
```

- `meowButton.disabled = true` greys out the button and blocks clicks on it.
- The `"ended"` listener goes **on the sound player**, not on the button, because the *sound* is what ends. It's registered once per card, outside the click listener, so it's only added once.
- (Your CSS doesn't have a style for disabled buttons yet. You could add `button:disabled { opacity: 0.6; cursor: wait; }`.)
</details>

---

## Check your understanding

<details>
<summary>1. What's the difference between <code>cat.name</code> and <code>cat[name]</code>?</summary>

`cat.name` reads the key literally called `name`. `cat[name]` first looks at the *variable* `name`, and uses its value as the key: if `name` is `"friends"`, it reads `cat.friends`.
</details>

<details>
<summary>2. What do you get when you read a key that doesn't exist?</summary>

`undefined`. Reading it isn't an error, but using it as if it were something (like `undefined.length`) is.
</details>

<details>
<summary>3. <code>const penny = { friends: 134 };</code> Is <code>penny.friends = 135;</code> allowed?</summary>

Yes. `const` only stops you from putting a different value into the `penny` variable (`penny = something`). Changing a key inside the object is fine.
</details>

<details>
<summary>4. Why set <code>meow.currentTime = 0</code> before <code>meow.play()</code>?</summary>

`play()` continues from the current position, and does nothing if the sound is already playing. Rewinding to 0 first makes every click restart the meow from the beginning.
</details>

---

## Your code at the end of this lesson

```js
const meowSounds = {
  Penny: "sounds/penny.mp3",
  Fatty: "sounds/fatty.mp3",
  Manuel: "sounds/manuel.mp3",
};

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

  // ----- Meow -----
  const meowButton = card.querySelector(".meowButton");
  const name = card.querySelector(".nameText").textContent;
  const meow = new Audio(meowSounds[name]);

  meowButton.addEventListener("click", () => {
    meow.currentTime = 0;
    meow.play();
  });
});
```

Commit: `git add .` then `git commit -m "Lesson 5: meows"`.

[Next: Lesson 6, Keyboard controls →](06-keyboard.md)
