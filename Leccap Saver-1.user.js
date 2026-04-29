// ==UserScript==
// @name         Leccap Saver
// @namespace    http://tampermonkey.net/
// @version      1
// @description  try to take over the world!
// @author       dombar
// @match        https://leccap.engin.umich.edu/leccap/player/r/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=umich.edu
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '30px';
    container.style.left = '20px';
    container.style.zIndex = '9999999';

    const startButton = document.createElement('button');
    startButton.textContent = 'Save Lecture';
    startButton.style.padding = '10px 20px';
    startButton.style.backgroundColor = '#061647';
    startButton.style.color = '#fcc800';
    startButton.style.border = 'none';
    startButton.style.borderRadius = '5px';
    startButton.style.cursor = 'pointer';
    startButton.style.fontSize = '16px';
    startButton.style.fontWeight = 'bold';
    startButton.style.display = 'block';

    startButton.onmouseover = () => {startButton.style.backgroundColor = '#0a236e'};
    startButton.onmouseout = () => {startButton.style.backgroundColor = '#061647'};

    const closeBtn = document.createElement('div');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '-8px';
    closeBtn.style.left = '-8px';
    closeBtn.style.width = '18px';
    closeBtn.style.height = '18px';
    closeBtn.style.backgroundColor = '#d9534f';
    closeBtn.style.color = 'white';
    closeBtn.style.borderRadius = '50%';
    closeBtn.style.display = 'flex';
    closeBtn.style.alignItems = 'center';
    closeBtn.style.justifyContent = 'center';
    closeBtn.style.fontSize = '14px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.fontWeight = 'bold';
    closeBtn.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';

    container.appendChild(startButton);
    container.appendChild(closeBtn);

    const autoRemoveTimer = setTimeout(() => {
        if (document.body.contains(container)) {
            container.remove();
        }
    }, 20000);

    closeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        container.remove();
        clearTimeout(autoRemoveTimer);
    });

    startButton.addEventListener('click', function() {
        container.remove();
        clearTimeout(autoRemoveTimer);
        const tempVideo = document.getElementById('tempvideoid');
        if (tempVideo && tempVideo.src) {
            window.open(tempVideo.src);
        } else {
            console.error("Video element 'tempvideoid' not found yet.");
        }
    });

    const appendContainer = () => {
        if (document.body) {
            document.body.appendChild(container);
        } else {
            setTimeout(appendContainer, 100);
        }
    };
    appendContainer();

})();