# 🎨 ASCII Pro JS Library

A lightweight, powerful JavaScript library for converting images into high-quality ASCII art. This library allows for custom character mapping, real-time resolution scaling, and optional TrueColor (HTML/CSS) support.



## 🚀 Key Features

- **Custom Character Sets**: Define your own strings to map pixel density (e.g., `01` for binary or `█▓▒░` for blocks).
- **TrueColor Support**: Generates inline CSS `rgb()` colors to match the original image.
- **Monochrome Toggle**: Switch between colored HTML output and raw text output.
- **Smart Scaling**: Automatically adjusts the aspect ratio to compensate for the vertical height of monospace fonts.
- **Inversion Mode**: Easily flip the brightness mapping for dark-on-light or light-on-dark backgrounds.

## 🛠️ How it Works

The library uses the **HTML5 Canvas API** to extract pixel data. To ensure visual accuracy, it calculates the **Perceptual Luminance** of every pixel using the following formula:

$$L = 0.2126R + 0.7152G + 0.0722B$$

This ensures that green pixels (which appear brighter to humans) are mapped to lighter ASCII characters than blue pixels of the same raw intensity.

## 📖 API Documentation

### Initialization
```javascript
const processor = new AsciiArt();

```

### The `generate` Method

```javascript
processor.generate(image, width, characters, invert, useColor);

```

| Parameter | Type | Description |
| --- | --- | --- |
| `image` | `HTMLImageElement` | The source image to convert. |
| `width` | `number` | Target width in characters (e.g., `150`). |
| `characters` | `string` | Your custom set (from Darkest to Lightest). |
| `invert` | `boolean` | `true` to flip the mapping (Negative effect). |
| `useColor` | `boolean` | `true` for colored `<span>` tags, `false` for raw text. |

## 🎮 Recommended Character Sets

Try these in the custom character input:

* **Classic:** `@#W$9876543210?!abc;:+=-,._ `
* **Binary:** `01`
* **Blocks:** `█▓▒░ `
* **Minimalist:** `MWN$@%&!?:;^,. `

## 💻 Installation & Setup

1. Save the `script.js` file in your project.
2. Link it in your HTML:
```html
<script src="script.js"></script>

```


3. Ensure your output container uses a **Monospace Font**:
```css
#ascii-output {
    font-family: monospace;
    line-height: 1;
    white-space: pre;
}

```



## 📝 License

MIT License. Free to use for personal and commercial projects.

