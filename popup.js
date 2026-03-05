// Popup script for Video Speed Controller Extension

document.addEventListener('DOMContentLoaded', () => {
    const speedValue = document.getElementById('speedValue');
    const speedSlider = document.getElementById('speedSlider');
    const videoCount = document.getElementById('videoCount');
    const presetButtons = document.querySelectorAll('.preset-btn');
    const decreaseBtn = document.getElementById('decreaseBtn');
    const increaseBtn = document.getElementById('increaseBtn');
    const resetBtn = document.getElementById('resetBtn');

    let currentSpeed = 1.0;

    // Get current tab
    function getCurrentTab(callback) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]) {
                callback(tabs[0]);
            }
        });
    }

    // Send message to content script
    function sendMessage(action, data = {}) {
        getCurrentTab((tab) => {
            chrome.tabs.sendMessage(tab.id, { action, ...data }, (response) => {
                if (chrome.runtime.lastError) {
                    console.error('Error:', chrome.runtime.lastError.message);
                    videoCount.textContent = 'No videos found';
                    return;
                }

                if (response && response.speed !== undefined) {
                    updateUI(response.speed);

                    if (response.videoCount !== undefined) {
                        const count = response.videoCount;
                        videoCount.textContent = count === 0 ? 'No videos' :
                            count === 1 ? '1 video' :
                                `${count} videos`;
                    }
                }
            });
        });
    }

    // Update UI elements
    function updateUI(speed) {
        currentSpeed = speed;
        speedValue.textContent = `${speed.toFixed(2)}x`;
        speedSlider.value = speed;

        // Update active preset button
        presetButtons.forEach(btn => {
            const btnSpeed = parseFloat(btn.dataset.speed);
            if (Math.abs(btnSpeed - speed) < 0.01) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Initialize - get current speed
    sendMessage('get-speed');

    // Slider input
    speedSlider.addEventListener('input', (e) => {
        const speed = parseFloat(e.target.value);
        sendMessage('set-speed', { speed });
    });

    // Preset buttons
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const speed = parseFloat(btn.dataset.speed);
            sendMessage('set-speed', { speed });
        });
    });

    // Control buttons
    decreaseBtn.addEventListener('click', () => {
        sendMessage('decrease-speed');
    });

    increaseBtn.addEventListener('click', () => {
        sendMessage('increase-speed');
    });

    resetBtn.addEventListener('click', () => {
        sendMessage('reset-speed');
    });

    // Keyboard shortcuts in popup
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            sendMessage('decrease-speed');
        } else if (e.key === 'ArrowRight') {
            sendMessage('increase-speed');
        } else if (e.key === '0' || e.key === 'r') {
            sendMessage('reset-speed');
        }
    });

    // Listen for keyboard shortcut commands
    chrome.commands.onCommand.addListener((command) => {
        if (command === 'increase-speed') {
            sendMessage('increase-speed');
        } else if (command === 'decrease-speed') {
            sendMessage('decrease-speed');
        } else if (command === 'reset-speed') {
            sendMessage('reset-speed');
        }
    });
});
