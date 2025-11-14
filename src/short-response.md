# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('circle');
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super('square');
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1

This snippet demonstrates **polymorphism** because each `class` **inherits** the `Shape class` which also inherits the `getArea()` **method**. However, the inherited method is unique for each **sub class**. This is **overriding** the original `getArea()` method, based on the specific shape sub class.

---

## Prompt 2

Look at this code:

```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() { 
    return `Playing media: ${this.title}`; 
  }
}

class Song extends Media {
  constructor(title, artist) {
    super(title);
    this.artist = artist;
  }
  play() {
    return `♪ ${super.play()} by ${this.artist}`;
  }
}

class Podcast extends Media {
  constructor(title, host) {
    super(title);
    this.host = host;
  }
  play() {
    return `🎙️ ${super.play()} hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3")
];

playlist.forEach(item => {
  console.log(item.play());
});
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2


I rewrote the `Song` and the `Podcast` **classes** to `extend` the `Media` class. Then, I changed the `playSong()` and the `playPodcast()` **methods** to **override** the **inherited** `play()` method from `Media`. I also edited the last **higher order array method** `playlist.forEach()` to call `console.log(item.play)` instead of checking each **instance** and printing the the `playSong()` and the `playPodcast()`, since we used **polymorphism** to have `play()` to work for all **subclasses**. 

If I made a new `class` of `Video` using the original code, I would have to have a separate `play()` method maybe `playVideo()`. Whereas now I can add `play()` and override it. Heres an example:

```js
class Video {
  constructor(title, host) {
    this.title = title;
    this.host = host;
  }
  playVideo() {
    return `Playing media: ${this.title} played by ${this.host}`;
  }
}

playlist.forEach(item => {
  if (item instanceof Song) {
    console.log(item.playSong());
  } else if (item instanceof Podcast) {
    console.log(item.playPodcast());
  } else if (item instanceof Video) {
    console.log(item.playVideo());
  } else {
    console.log(item.play());
  }
});
```

**Or** I can do:

```js
class Video extends Media{
  constructor(title, host) {
    super(title)
    this.host = host;
  }
  play() {
    return `${super.play()} played by ${this.host}`;
  }
}

playlist.forEach(item => {
  console.log(item.play());
});
```
