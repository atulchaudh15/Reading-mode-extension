
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('activate');
    
    if (button) {
        button.addEventListener('click', async () => {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: ['contentScript.js']
            });
        });
    }
});