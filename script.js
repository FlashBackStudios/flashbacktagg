const music = document.getElementById('xmas-music');

function startSite() {
    document.getElementById('overlay').style.display = 'none';
    music.play();
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Galaxy and Snow
    const galaxy = document.getElementById('galaxy-bg');
    const snowContainer = document.getElementById('snow-canvas');
    
    for(let i=0; i<100; i++) {
        let star = document.createElement('div');
        star.className = 'star';
        star.style.width = star.style.height = Math.random() * 2 + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        galaxy.appendChild(star);

        let flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.innerHTML = '❄';
        flake.style.left = Math.random() * 100 + '%';
        flake.style.fontSize = Math.random() * 10 + 10 + 'px';
        flake.style.animationDuration = Math.random() * 3 + 4 + 's';
        flake.style.opacity = Math.random();
        snowContainer.appendChild(flake);
    }

    // 2. Tab Switching
    window.switchTab = (id) => {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    };

    // 3. Simulated Live Counter
    let count = 124;
    setInterval(() => {
        count += Math.floor(Math.random() * 5) - 2;
        document.getElementById('user-count').innerText = Math.max(count, 50);
    }, 4000);

    // 4. Admin Secret: Click logo 5 times to upload trailer
    let clicks = 0;
    document.getElementById('admin-trigger').onclick = () => {
        clicks++;
        if(clicks === 5) {
            document.getElementById('admin-panel').classList.remove('hidden');
            alert("Admin: Video upload enabled.");
        }
    };

    document.getElementById('video-input').onchange = function(e) {
        const file = e.target.files[0];
        if(file) document.getElementById('main-video').src = URL.createObjectURL(file);
    };
});

function sendMsg() {
    const name = document.getElementById('chat-user').value || "Guest";
    const msg = document.getElementById('chat-input').value;
    if(!msg) return;
    const display = document.getElementById('chat-display');
    const p = document.createElement('p');
    p.innerHTML = `<span style="color: gold">${name}:</span> ${msg}`;
    display.appendChild(p);
    document.getElementById('chat-input').value = '';
    display.scrollTop = display.scrollHeight;
}