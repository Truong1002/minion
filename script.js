// ==========================================
// HEART OF LOVE
// Nhân vật bắn từng trái tim nhỏ ("biu"), các tim bay tới ghép thành
// một trái tim lớn; ghép xong thì trái tim lớn đập thình thịch.
// ==========================================

(() => {
    // Hình trái tim lớn: mỗi '#' là một trái tim nhỏ
    const SHAPE = [
        '.###...###.',
        '#####.#####',
        '###########',
        '###########',
        '###########',
        '.#########.',
        '..#######..',
        '...#####...',
        '....###....',
        '.....#.....',
    ];
    const COLS = SHAPE[0].length;
    const ROWS = SHAPE.length;

    const START_DELAY = 500; // ms trước phát bắn đầu tiên
    const SHOT_GAP = 95;     // ms giữa hai phát bắn
    const FLIGHT = 850;      // ms một trái tim bay tới chỗ

    const love = document.getElementById('love');
    const hand = document.getElementById('hand');
    const arm = document.getElementById('arm');
    const biu = document.getElementById('biu');
    const replayBtn = document.getElementById('replay');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Rải các ô tim vào lưới (vị trí theo %, nên tự co giãn theo khung)
    const hearts = [];
    SHAPE.forEach((row, r) => {
        [...row].forEach((cell, c) => {
            if (cell !== '#') return;
            const el = document.createElement('div');
            el.style.left = (c / COLS * 100) + '%';
            el.style.top = (r / ROWS * 100) + '%';
            love.appendChild(el);
            hearts.push(el);
        });
    });

    let timers = [];

    // Tâm bàn tay, tính theo toạ độ của lưới tim
    function handPoint() {
        const h = hand.getBoundingClientRect();
        const l = love.getBoundingClientRect();
        return { x: h.left + h.width / 2 - l.left, y: h.top + h.height / 2 - l.top };
    }

    // Gỡ class rồi gắn lại để animation CSS chạy lại từ đầu
    function kick(node, cls) {
        node.classList.remove(cls);
        node.getBoundingClientRect();
        node.classList.add(cls);
    }

    function shoot(el) {
        const from = handPoint();
        const dx = from.x - (el.offsetLeft + el.offsetWidth / 2);
        const dy = from.y - (el.offsetTop + el.offsetHeight / 2);
        const lift = 30 + Math.abs(dx) * 0.25; // bay vòng cung lên trên

        el.classList.add('shown');
        el.animate([
            { transform: `translate(${dx}px, ${dy}px) scale(0.3) rotate(-25deg)`, opacity: 0 },
            { opacity: 1, offset: 0.12 },
            { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - lift}px) scale(0.8) rotate(10deg)`, offset: 0.5 },
            { transform: 'translate(0, 0) scale(1.35) rotate(0deg)', offset: 0.85 },
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
        ], { duration: FLIGHT, easing: 'cubic-bezier(.25,.8,.35,1)' });

        kick(arm, 'recoil');
        kick(biu, 'pop');
    }

    function finish() {
        love.classList.add('beating');
        replayBtn.disabled = false;
    }

    function play() {
        timers.forEach(clearTimeout);
        timers = [];
        replayBtn.disabled = true;
        love.classList.remove('beating');
        hearts.forEach((el) => {
            el.getAnimations().forEach((a) => a.cancel());
            el.classList.remove('shown');
        });

        if (reduceMotion) {
            hearts.forEach((el) => el.classList.add('shown'));
            finish();
            return;
        }

        hearts.forEach((el, i) => {
            timers.push(setTimeout(() => shoot(el), START_DELAY + i * SHOT_GAP));
        });
        timers.push(setTimeout(finish, START_DELAY + hearts.length * SHOT_GAP + FLIGHT));
    }

    replayBtn.addEventListener('click', play);

    // Chờ font tải xong để chữ "biu" không bị nhảy khi đang bắn
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(play);
})();
