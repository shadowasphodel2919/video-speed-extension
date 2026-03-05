// Video Speed Controller - Content Script
// This script runs on all pages and controls video playback

(function () {
  'use strict';

  // Configuration
  const SPEED_STEP = 0.25;
  const MIN_SPEED = 0.25;
  const MAX_SPEED = 6.0;
  const DEFAULT_SPEED = 1.0;

  // State
  let currentSpeed = DEFAULT_SPEED;
  let overlay = null;

  // Create speed indicator overlay
  function createOverlay() {
    const div = document.createElement('div');
    div.id = 'video-speed-overlay';
    div.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, rgba(30, 30, 50, 0.95), rgba(50, 30, 70, 0.95));
      color: #fff;
      padding: 12px 20px;
      border-radius: 12px;
      font-family: 'Segoe UI', system-ui, sans-serif;
      font-size: 16px;
      font-weight: 600;
      z-index: 2147483647;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1);
      opacity: 0;
      transform: translateY(-10px);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
      backdrop-filter: blur(10px);
    `;
    document.body.appendChild(div);
    return div;
  }

  // Show speed overlay
  function showSpeedOverlay(speed) {
    if (!overlay) {
      overlay = createOverlay();
    }

    overlay.textContent = `Speed: ${speed.toFixed(2)}x`;
    overlay.style.opacity = '1';
    overlay.style.transform = 'translateY(0)';

    // Hide after 1.5 seconds
    setTimeout(() => {
      if (overlay) {
        overlay.style.opacity = '0';
        overlay.style.transform = 'translateY(-10px)';
      }
    }, 1500);
  }

  // Get all video elements
  function getAllVideos() {
    return Array.from(document.querySelectorAll('video'));
  }

  // Set speed for all videos
  function setVideoSpeed(speed) {
    const videos = getAllVideos();

    if (videos.length === 0) {
      console.log('No video elements found on this page');
      return false;
    }

    // Clamp speed to valid range
    speed = Math.max(MIN_SPEED, Math.min(MAX_SPEED, speed));
    currentSpeed = speed;

    videos.forEach(video => {
      video.playbackRate = speed;
    });

    // Save preference
    chrome.storage.sync.set({ preferredSpeed: speed });

    showSpeedOverlay(speed);
    return true;
  }

  // Increase speed
  function increaseSpeed() {
    const newSpeed = Math.min(MAX_SPEED, currentSpeed + SPEED_STEP);
    setVideoSpeed(newSpeed);
  }

  // Decrease speed
  function decreaseSpeed() {
    const newSpeed = Math.max(MIN_SPEED, currentSpeed - SPEED_STEP);
    setVideoSpeed(newSpeed);
  }

  // Reset speed
  function resetSpeed() {
    setVideoSpeed(DEFAULT_SPEED);
  }

  // Apply saved speed when videos are loaded
  function applySavedSpeed() {
    chrome.storage.sync.get(['preferredSpeed'], (result) => {
      if (result.preferredSpeed) {
        currentSpeed = result.preferredSpeed;
        const videos = getAllVideos();
        videos.forEach(video => {
          video.playbackRate = result.preferredSpeed;
        });
      }
    });
  }

  // Listen for keyboard shortcuts
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'increase-speed') {
      increaseSpeed();
      sendResponse({ success: true, speed: currentSpeed });
    } else if (request.action === 'decrease-speed') {
      decreaseSpeed();
      sendResponse({ success: true, speed: currentSpeed });
    } else if (request.action === 'reset-speed') {
      resetSpeed();
      sendResponse({ success: true, speed: currentSpeed });
    } else if (request.action === 'set-speed') {
      setVideoSpeed(request.speed);
      sendResponse({ success: true, speed: currentSpeed });
    } else if (request.action === 'get-speed') {
      const videos = getAllVideos();
      const videoCount = videos.length;
      sendResponse({
        speed: currentSpeed,
        videoCount: videoCount,
        hasVideo: videoCount > 0
      });
    }
    return true;
  });

  // Observe DOM for new videos
  const observer = new MutationObserver((mutations) => {
    const videos = getAllVideos();
    videos.forEach(video => {
      if (video.playbackRate !== currentSpeed) {
        video.playbackRate = currentSpeed;
      }
    });
  });

  // Start observing
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Apply saved speed when page loads
  applySavedSpeed();

  // Re-apply speed when videos start playing
  document.addEventListener('play', (e) => {
    if (e.target.tagName === 'VIDEO') {
      e.target.playbackRate = currentSpeed;
    }
  }, true);

  console.log('Video Speed Controller extension loaded');
})();
