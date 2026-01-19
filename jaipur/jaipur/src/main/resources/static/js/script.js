'use strict';

/**
 * navbar toggle
 */

const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const navElemArr = [navOpenBtn, navCloseBtn, overlay];

const navToggleEvent = function (elem) {
  for (let i = 0; i < elem.length; i++) {
    elem[i].addEventListener("click", function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    });
  }
}

navToggleEvent(navElemArr);
navToggleEvent(navLinks);



/**
 * header sticky & go to top
 */

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {

  if (window.scrollY >= 200) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }

});



/**
 * YouTube video unmute
 */

let player;
let videoUnmuted = false;

// Load YouTube IFrame API
function onYouTubeIframeAPIReady() {
  const iframe = document.getElementById('hero-video-iframe');
  if (iframe) {
    player = new YT.Player('hero-video-iframe', {
      events: {
        'onReady': onPlayerReady
      }
    });
  }
}

function onPlayerReady(event) {
  // Unmute after a short delay
  setTimeout(() => {
    try {
      event.target.unMute();
      videoUnmuted = true;
    } catch (e) {
      console.log('Could not unmute video:', e);
    }
  }, 1000);
}

// Unmute on user interaction (click or scroll)
function attemptUnmute() {
  if (player && !videoUnmuted) {
    try {
      player.unMute();
      videoUnmuted = true;
      // Remove event listeners after successful unmute
      window.removeEventListener('click', attemptUnmute);
      window.removeEventListener('scroll', attemptUnmute);
    } catch (e) {
      console.log('Could not unmute video:', e);
    }
  }
}

// Add event listeners for user interaction
window.addEventListener('click', attemptUnmute, { once: true });
window.addEventListener('scroll', attemptUnmute, { once: true });

// Load YouTube IFrame API script if not already loaded
if (!window.YT) {
  const tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
} else {
  onYouTubeIframeAPIReady();
}