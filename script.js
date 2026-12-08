let splashTimers = [];

function clearSplashTimers() {
    splashTimers.forEach(t => clearTimeout(t));
    splashTimers = [];
}

function runSplashSequence() {
    clearSplashTimers();
    document.body.classList.add('intro-active');
    document.body.classList.remove('sp-step-1', 'sp-step-2', 'sp-step-3', 'app-ready');

    splashTimers.push(setTimeout(() => {
        document.body.classList.add('sp-step-1');
    }, 150));

    splashTimers.push(setTimeout(() => {
        document.body.classList.add('sp-step-2');
    }, 850));

    splashTimers.push(setTimeout(() => {
        document.body.classList.add('sp-step-3');
    }, 1500));
}

function openCvView(viewName = 'home') {
    clearSplashTimers();
    document.body.classList.remove('intro-active');
    document.body.classList.add('app-ready');

    document.querySelectorAll('.view').forEach(v => {
        v.classList.toggle('active', v.id === 'view-' + viewName);
    });

    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.nav === viewName);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('splashEnterBtn').addEventListener('click', () => openCvView('home'));
document.getElementById('skipSplashBtn').addEventListener('click', () => openCvView('home'));
document.getElementById('replayIntroBtn').addEventListener('click', runSplashSequence);

document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => {
        openCvView(el.dataset.nav);
    });
});

// فلترة بطاقات المهارات
document.querySelectorAll('.u-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const filter = tab.dataset.u;
        document.querySelectorAll('.u-tab').forEach(t => t.classList.toggle('active', t === tab));

        document.querySelectorAll('.u-card').forEach(card => {
            const cats = card.dataset.cat.split(' ');
            const show = filter === 'all' || cats.includes(filter);
            card.classList.toggle('hide', !show);
        });
    });
});

window.addEventListener('DOMContentLoaded', runSplashSequence);