const htmlTextarea = document.getElementById('html');
const cssTextarea = document.getElementById('css');
const jsTextarea = document.getElementById('js');
const outputFrame = document.getElementById('output');

// Function to apply a glow effect when updating
function applyGlowEffect(element) {
    element.classList.add('glow-effect');
    setTimeout(() => element.classList.remove('glow-effect'), 500);
}

// Update the iframe content dynamically
function updateOutput() {
    const html = htmlTextarea.value;
    const css = `<style>${cssTextarea.value}</style>`;
    const js = `<script>${jsTextarea.value}<\/script>`;
    const combinedContent = `${html}${css}${js}`;

    // Write to the iframe
    const outputDoc = outputFrame.contentDocument || outputFrame.contentWindow.document;
    outputDoc.open();
    outputDoc.write(combinedContent);
    outputDoc.close();

    // Apply glow effects to the output section
    applyGlowEffect(outputFrame);
}

// Add event listeners for real-time updates with transitions
function addEventListeners() {
    htmlTextarea.addEventListener('input', () => {
        updateOutput();
        applyGlowEffect(htmlTextarea);
    });

    cssTextarea.addEventListener('input', () => {
        updateOutput();
        applyGlowEffect(cssTextarea);
    });

    jsTextarea.addEventListener('input', () => {
        updateOutput();
        applyGlowEffect(jsTextarea);
    });
}

// Add transition effects on section focus
function addFocusEffects() {
    const textareas = [htmlTextarea, cssTextarea, jsTextarea];
    textareas.forEach((textarea) => {
        textarea.addEventListener('focus', () => {
            textarea.parentElement.classList.add('focused-section');
        });

        textarea.addEventListener('blur', () => {
            textarea.parentElement.classList.remove('focused-section');
        });
    });
}

// Initialize all effects
function init() {
    addEventListeners();
    addFocusEffects();
    updateOutput(); // Initial render
}

// Run initialization
init();
