function randomHexColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

function hexToHsl(hex) {
    const rgb = hexToRgb(hex);
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
    const rgb = hslToRgb(h, s, l);
    return '#' + ((1 << 24) + (rgb.r << 16) + (rgb.g << 8) + rgb.b).toString(16).slice(1);
}

function hslToRgb(h, s, l) {
    const hueToRgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
    };

    h /= 360;
    s /= 100;
    l /= 100;

    let r, g, b;
    if (s === 0) {
        r = g = b = l;
    } else {
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        r = hueToRgb(p, q, h + 1 / 3);
        g = hueToRgb(p, q, h);
        b = hueToRgb(p, q, h - 1 / 3);
    }

    return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function adjustHue(h, degrees) {
    return (h + degrees) % 360;
}




function monochromatic(baseColor) {
    const hsl = hexToHsl(baseColor);
    return Array.from({ length: 5 }, (_, i) => {
        const lightness = 20 + (i * 15) % 100;
        return hslToHex(hsl.h, hsl.s, lightness);
    });
}

function analogous(baseColor) {
    const hsl = hexToHsl(baseColor);
    const palette = [baseColor];
    for (let i = 1; i < 5; i++) {
        const hue = adjustHue(hsl.h, i * 30);
        palette.push(hslToHex(hue, hsl.s, hsl.l));
    }
    return palette;
}

function complementary(baseColor) {
    const hsl = hexToHsl(baseColor);
    const complementaryHue = adjustHue(hsl.h, 180);
    const palette = [baseColor, hslToHex(complementaryHue, hsl.s, hsl.l)];

    for (let i = 1; i < 4; i++) {
        const lightness = 20 + (i * 20) % 100;
        palette.push(hslToHex(complementaryHue, hsl.s, lightness));
    }

    return palette;
}

function splitComplementary(baseColor) {
    const hsl = hexToHsl(baseColor);
    const splitComplementaryHues = [
        adjustHue(hsl.h, 150),
        adjustHue(hsl.h, 210)
    ];

    const palette = [baseColor];

    for (let i = 0; i < 2; i++) {
        palette.push(hslToHex(splitComplementaryHues[i], hsl.s, hsl.l));
    }

    for (let i = 1; i < 3; i++) {
        const lightness = 30 + (i * 30) % 100;
        splitComplementaryHues.forEach(hue => {
            palette.push(hslToHex(hue, hsl.s, lightness));
        });
    }

    return palette.slice(0, 5);
}

function triadic(baseColor) {
    const hsl = hexToHsl(baseColor);
    const palette = [baseColor];

    for (let i = 1; i < 5; i++) {
        const hue = adjustHue(hsl.h, (i % 3) * 120);
        const lightness = hsl.l + (Math.floor(i / 3) * 30);
        palette.push(hslToHex(hue, hsl.s, lightness));
    }

    return palette;
}

function square(baseColor) {
    const hsl = hexToHsl(baseColor);
    const palette = [baseColor];

    for (let i = 1; i < 5; i++) {
        const hue = adjustHue(hsl.h, (i % 4) * 90);
        const lightness = hsl.l + (Math.floor(i / 4) * 30);
        palette.push(hslToHex(hue, hsl.s, lightness));
    }

    return palette;
}


function rectangle(baseColor) {
    const hsl = hexToHsl(baseColor);
    const palette = [baseColor];

    for (let i = 1; i < 5; i++) {
        const hue = adjustHue(hsl.h, (i % 2) * 60 + (i >= 2 ? 120 : 0));
        const lightness = hsl.l + (Math.floor(i / 2) * 30);
        palette.push(hslToHex(hue, hsl.s, lightness));
    }

    return palette;
}

