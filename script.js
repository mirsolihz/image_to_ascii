class AsciiArt {
    /**
     * @param {HTMLImageElement} img 
     * @param {number} width 
     * @param {string} chars 
     * @param {boolean} invert 
     * @param {boolean} useColor - New toggle
     */
    generate(img, width, chars, invert, useColor) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const aspectRatio = img.height / img.width;
        const height = Math.floor(width * aspectRatio * 0.55);

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        const imageData = ctx.getImageData(0, 0, width, height).data;
        let output = "";

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const offset = (y * width + x) * 4;
                const r = imageData[offset];
                const g = imageData[offset + 1];
                const b = imageData[offset + 2];
                const a = imageData[offset + 3];

                if (a < 10) {
                    output += "&nbsp;";
                    continue;
                }

                let brightness = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
                if (invert) brightness = 1 - brightness;

                const charIndex = Math.floor(brightness * (chars.length - 1));
                let char = chars[charIndex];
                if (char === " ") char = "&nbsp;";

                // COLOR LOGIC CHECK
                if (useColor) {
                    output += `<span style="color: rgb(${r},${g},${b})">${char}</span>`;
                } else {
                    output += char;
                }
            }
            output += "\n";
        }
        return output;
    }
}

// UI Handling
const processor = new AsciiArt();
const preview = document.getElementById('preview');
const result = document.getElementById('ascii-result');

document.getElementById('generateBtn').addEventListener('click', () => {
    if (!preview.src || preview.style.display === "none") return alert("Upload an image first!");
    
    const chars = document.getElementById('charSet').value;
    const width = parseInt(document.getElementById('widthRange').value);
    const invert = document.getElementById('invert').checked;
    const useColor = document.getElementById('useColor').checked; // Get checkbox value

    const art = processor.generate(preview, width, chars, invert, useColor);
    result.innerHTML = art;
    
    // If color is OFF, we can change the text color of the whole box to white
    result.style.color = useColor ? "transparent" : "#fff";
});

// (Keep existing File Upload and Slider logic from previous step)

// File Upload Logic
document.getElementById('upload').addEventListener('change', (e) => {
    const reader = new FileReader();
    reader.onload = (event) => {
        preview.src = event.target.result;
        preview.style.display = "block";
    };
    reader.readAsDataURL(e.target.files[0]);
});

// Update label on slider change
document.getElementById('widthRange').addEventListener('input', (e) => {
    document.getElementById('widthValue').textContent = e.target.value;
});

// Binary: 01

// Blocks: █▓▒░

// Minimalist: #+-.