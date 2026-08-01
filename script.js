document.addEventListener('DOMContentLoaded', () => {
    const page1 = document.getElementById('page-1');
    const page2 = document.getElementById('page-2');
    const page3 = document.getElementById('page-3');

    const openBtn = document.getElementById('open-btn');
    const nextBtn = document.getElementById('next-btn');
    const replayBtn = document.getElementById('replay-btn');
    const musicToggle = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    const musicText = musicToggle.querySelector('.music-text');

    const typewriterElement = document.getElementById('typewriter-text');
    const petalsContainer = document.querySelector('.petals-container');
    const bokehContainer = document.querySelector('.bokeh-container');
    const gardenRow = document.getElementById('garden-row');
    const letterCard = document.getElementById('letter-card');
    const finaleBloom = document.getElementById('finale-bloom');
    const dots = document.querySelectorAll('.dot');

    const letterMessage = `Birthdays have a wonderful way of reminding us to pause for a moment and celebrate the people who make life a little brighter.

Your kindness, your honesty, and your beautiful soul are qualities that deserve to be appreciated. They are part of what makes you who you are, and they have a way of leaving a positive mark on the people around you.

Hope this little gesture is a reminder of how special you are.`;

    let isMusicPlaying = false;

    initAmbientPetals();
    initBokehLights();

    // Audio Toggle
    musicToggle.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicText.textContent = "Sound Off";
            isMusicPlaying = false;
        } else {
            bgMusic.play().then(() => {
                musicText.textContent = "Sound On";
                isMusicPlaying = true;
            }).catch(() => {});
        }
    });

    function setDot(n) {
        dots.forEach(d => d.classList.toggle('active', Number(d.dataset.dot) === n));
    }

    // Page 1 -> 2
    openBtn.addEventListener('click', () => {
        if (!isMusicPlaying) {
            bgMusic.play().then(() => {
                musicText.textContent = "Sound On";
                isMusicPlaying = true;
            }).catch(() => {});
        }

        page1.classList.remove('active-page');
        page2.classList.add('active-page');
        setDot(2);

        setTimeout(() => {
            growGarden();
        }, 500);
    });

    // Garden bloom sequence
    const gardenSequence = ['rose-pink', 'rose-white', 'lily-white', 'rose-pink', 'lily-white', 'rose-white', 'rose-pink'];

    function growGarden() {
        gardenSequence.forEach((type, i) => {
            const flower = document.createElement('div');
            flower.className = 'garden-flower';

            const stem = document.createElement('div');
            stem.className = 'gf-stem';

            const head = document.createElement('div');
            head.className = 'gf-head';
            head.innerHTML = `<svg viewBox="0 0 120 120" width="100%" height="100%"><use href="#${type}"/></svg>`;

            flower.appendChild(stem);
            flower.appendChild(head);
            gardenRow.appendChild(flower);

            const delay = i * 260;
            setTimeout(() => {
                flower.classList.add('bloom');
                setTimeout(() => flower.classList.add('sway'), 700);
            }, delay);
        });

        const totalTime = gardenSequence.length * 260 + 900;
        setTimeout(() => {
            letterCard.classList.add('revealed');
            startTypewriter();
        }, totalTime);
    }

    // Typewriter
    function startTypewriter() {
        let i = 0;
        const speed = 28;
        typewriterElement.textContent = "";

        function type() {
            if (i < letterMessage.length) {
                typewriterElement.textContent += letterMessage.charAt(i);
                i++;

                const nearBottom = letterCard.scrollHeight - letterCard.scrollTop - letterCard.clientHeight < 40;
                if (nearBottom) {
                    letterCard.scrollTo({ top: letterCard.scrollHeight, behavior: 'smooth' });
                }

                setTimeout(type, speed);
            } else {
                nextBtn.classList.remove('hidden');
                setTimeout(() => nextBtn.classList.add('visible'), 50);
            }
        }
        type();
    }

    // Page 2 -> 3: cake transition
    const cakeScene = document.getElementById('cake-scene');
    const candle = document.getElementById('candle-1');

    nextBtn.addEventListener('click', () => {
        cakeScene.classList.add('show');

        setTimeout(() => candle.classList.add('blown'), 7500);

        setTimeout(() => {
            cakeScene.classList.remove('show');
            triggerFinaleBloom();
        }, 9200);

        setTimeout(() => {
            page2.classList.remove('active-page');
            page3.classList.add('active-page');
            setDot(3);
            candle.classList.remove('blown');
        }, 9900);
    });

    function triggerFinaleBloom() {
        finaleBloom.innerHTML = '';
        finaleBloom.classList.add('show');
        const types = ['rose-pink', 'rose-white', 'lily-white'];
        for (let i = 0; i < 46; i++) {
            const f = document.createElement('div');
            f.className = 'fb-flower';
            const type = types[Math.floor(Math.random() * types.length)];
            f.innerHTML = `<svg viewBox="0 0 120 120" width="100%" height="100%"><use href="#${type}"/></svg>`;
            f.style.animationDelay = `${Math.random() * 0.4}s`;
            finaleBloom.appendChild(f);
        }
        setTimeout(() => finaleBloom.classList.remove('show'), 2200);
    }

    // Replay
    replayBtn.addEventListener('click', () => {
        page3.classList.remove('active-page');
        nextBtn.classList.remove('visible');
        nextBtn.classList.add('hidden');
        typewriterElement.textContent = "";
        gardenRow.innerHTML = "";
        letterCard.classList.remove('revealed');
        finaleBloom.innerHTML = '';
        cakeScene.classList.remove('show');
        candle.classList.remove('blown');
        page1.classList.add('active-page');
        setDot(1);
    });

    // Heavy Petals Generator
    function initAmbientPetals() {
        for (let i = 0; i < 26; i++) createPetal();

        function createPetal() {
            const petal = document.createElement('div');
            petal.classList.add('floating-petal');

            const size = Math.random() * 10 + 7;
            petal.style.width = `${size}px`;
            petal.style.height = `${size * 1.5}px`;
            petal.style.left = `${Math.random() * 100}vw`;

            const duration = Math.random() * 6 + 5;
            petal.style.animationDuration = `${duration}s`;
            petal.style.animationDelay = `${Math.random() * 5}s`;

            petalsContainer.appendChild(petal);
            petal.addEventListener('animationiteration', () => {
                petal.style.left = `${Math.random() * 100}vw`;
            });
        }
    }

    // Bokeh Light Particles Generator
    function initBokehLights() {
        for (let i = 0; i < 14; i++) {
            const bokeh = document.createElement('div');
            bokeh.classList.add('bokeh-particle');

            const size = Math.random() * 40 + 15;
            bokeh.style.width = `${size}px`;
            bokeh.style.height = `${size}px`;
            bokeh.style.left = `${Math.random() * 100}vw`;

            const duration = Math.random() * 9 + 6;
            bokeh.style.animationDuration = `${duration}s`;
            bokeh.style.animationDelay = `${Math.random() * 5}s`;

            bokehContainer.appendChild(bokeh);
        }
    }
});