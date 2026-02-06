# 3D Interactive Animated Card

![Demo](https://s7.ezgif.com/tmp/ezgif-75e1422d756a3368.gif)

A modern, interactive 3D animated card component built with HTML, CSS, and JavaScript.  
The card tilts with cursor movement, features layered depth and glow effects, and has smooth animations. Ideal for portfolios, landing pages, or UI showcases.

---

## Features

- Mouse-based tilt animation with smooth motion  
- Dynamic glow effect that follows the cursor  
- Multi-layered depth for realistic 3D visuals  
- Polished card design with hover states  
- Smooth animations powered by `requestAnimationFrame`  
- Human-tuned motion values for a natural feel  
- Clean, modular codebase ready for customization

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/nerdblud/3DAnimatedCard.git
````

2. Navigate into the project folder:

```bash
cd 3DAnimatedCard
```

3. Open `index.html` in any modern browser.

No build tools or dependencies required — just plain HTML, CSS, and JavaScript.

---

## Project Structure

```
3DAnimatedCard/
├── index.html
├── style.css
├── index.js
└── README.md
```

---

## How It Works

### Mouse Interaction

The card tilts based on the cursor's position:

* Center is neutral (no tilt)
* Moving the cursor left/right rotates the card on the Y-axis
* Moving the cursor up/down rotates the card on the X-axis

Smoothing ensures that the animation is natural and fluid.

```js
targetY = ((x - centerX) / centerX) * MAX_TILT;
targetX = ((y - centerY) / centerY) * -MAX_TILT;
```

### Visual Effects

* Glow follows the cursor using CSS variables
* Depth is simulated via `translateZ()` for each element
* Hover triggers subtle lift and enhanced shadow

---

## Credits

Created by **nerdblud**

---

## License

This project is open source under the MIT License.
