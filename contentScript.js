(function enableReadingMode() {
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = `
        <div id="reading-mode-container" style="max-width: 800px; margin: auto; font-family: 'Georgia', serif; font-size: 18px; line-height: 1.6; padding: 20px; color: #333;">
            <h2 style="text-align: center; color: #222;">Reading Mode</h2>
            ${originalContent}
        </div>`;
    
    document.body.style.background = "#f4f4f4";
    document.body.style.color = "#333";
    
    const elementsToRemove = ['header', 'nav', 'footer', 'aside', 'script', 'iframe'];
    elementsToRemove.forEach(tagName => {
        const elements = document.querySelectorAll(tagName);
        elements.forEach(el => el.remove());
    });
})();