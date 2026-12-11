(() => {
    const h = document.querySelector('header.tm-shared');
    if (!h) return;

    const n = h.querySelector('.shared-nav');
    const s = h.querySelector('.shared-language');
    const b = h.querySelector('.shared-toggle');

    if (!n || !s || !b) return;

    const labels = {
        en: ['Home','New Spare Parts','Quality Used Spare Parts','Our Services','Training','About Us','Contact Us','Customer Reviews','Announcements'],
        rw: ['Ahabanza','Piyese nshya','Piyese zakoreshejwe','Serivisi zacu','Amahugurwa','Abo turi bo','Twandikire','Ubuhamya bw\u2019abakiriya','Amatangazo'],
        fr: ['Accueil','Pi\u00e8ces neuves','Pi\u00e8ces d\u2019occasion de qualit\u00e9','Nos services','Formation','\u00c0 propos','Contact','Avis clients','Annonces'],
        sw: ['Mwanzo','Vipuri vipya','Vipuri bora vilivyotumika','Huduma zetu','Mafunzo','Kuhusu sisi','Wasiliana nasi','Maoni ya wateja','Matangazo'],
        zh: ['\u9996\u9875','\u65b0\u914d\u4ef6','\u4f18\u8d28\u4e8c\u624b\u914d\u4ef6','\u6211\u4eec\u7684\u670d\u52a1','\u57f9\u8bad','\u5173\u4e8e\u6211\u4eec','\u8054\u7cfb\u6211\u4eec','\u5ba2\u6237\u8bc4\u4ef7','\u516c\u544a']
    };

    const pages = [
        'index.html',
        'new-product.html',
        'used-product.html',
        'services.html',
        'training.html',
        'about.html',
        'contact.html',
        'testimonials.html',
        'announcements.html'
    ];

    const languages = {
        en: 'English',
        rw: 'Kinyarwanda',
        fr: 'Fran\u00e7ais',
        sw: 'Kiswahili',
        zh: '\u4e2d\u6587'
    };

    const mobile = matchMedia('(max-width:1499px)');

    const overlay = document.createElement('div');
    overlay.className = 'tm-drawer-overlay';

    const menu = document.createElement('nav');
    menu.className = 'tm-drawer tm-menu-drawer';
    menu.id = 'tmMobileMenu';
    menu.setAttribute('aria-label','Mobile navigation');

    const langPanel = document.createElement('div');
    langPanel.className = 'tm-drawer tm-language-drawer';
    langPanel.id = 'tmLanguageMenu';

    const langButton = document.createElement('button');
    langButton.type = 'button';
    langButton.className = 'tm-language-button';
    langButton.setAttribute('aria-label','Select language');
    langButton.setAttribute('aria-controls','tmLanguageMenu');

    s.after(langButton);
    document.body.append(overlay,menu,langPanel);

    let opened = '';
    let previousOverflow = '';

    function flag(code) {
        const old = s.dataset.flag;
        s.dataset.flag = code;
        const bg = getComputedStyle(s).backgroundImage;
        s.dataset.flag = old || 'en';

        const img = document.createElement('img');
        img.alt = '';

        if (bg.startsWith('url(')) {
            img.src = bg.slice(4,-1).replace(/^["']|["']$/g,'');
        }

        return img;
    }

    function close() {
        if (opened) {
            document.body.style.overflow = previousOverflow;
        }

        opened = '';
        overlay.classList.remove('open');
        menu.classList.remove('open');
        langPanel.classList.remove('open');

        menu.inert = true;
        langPanel.inert = true;

        b.setAttribute('aria-expanded','false');
        langButton.setAttribute('aria-expanded','false');
        n.classList.remove('shared-open');
    }

    function open(which) {
        if (!mobile.matches) return;

        if (opened === which) {
            close();
            return;
        }

        close();

        previousOverflow = document.body.style.overflow;
        opened = which;

        document.documentElement.style.setProperty(
            '--tm-header-bottom',
            Math.max(0,h.getBoundingClientRect().bottom) + 'px'
        );

        document.body.style.overflow = 'hidden';

        overlay.classList.add('open');

        const panel = which === 'menu' ? menu : langPanel;
        panel.inert = false;
        panel.classList.add('open');

        b.setAttribute('aria-expanded',String(which === 'menu'));
        langButton.setAttribute('aria-expanded',String(which === 'language'));
    }

    function sync() {
        const lang = labels[s.value] ? s.value : 'en';
        const current = location.pathname.split('/').pop() || 'index.html';

        s.dataset.flag = lang;

        Array.from(n.querySelectorAll('a')).forEach(a => {
            const file = a.getAttribute('href').split('/').pop();
            const i = pages.indexOf(file);

            if (i >= 0 && a.textContent !== labels[lang][i]) {
                a.textContent = labels[lang][i];
            }
        });

        langButton.replaceChildren(
            flag(lang),
            document.createTextNode(lang.toUpperCase())
        );

        menu.replaceChildren();

        pages.forEach((page,i) => {
            const a = document.createElement('a');
            a.href = page;
            a.textContent = labels[lang][i];

            if (page === current) {
                a.className = 'active';
                a.setAttribute('aria-current','page');
            }

            a.addEventListener('click',close);
            menu.append(a);
        });

        langPanel.replaceChildren();

        Object.keys(languages).forEach(code => {
            const item = document.createElement('button');
            item.type = 'button';
            item.append(flag(code),document.createTextNode(languages[code]));

            if (code === lang) item.className = 'active';

            item.addEventListener('click',() => {
                s.value = code;
                s.dispatchEvent(new Event('change',{bubbles:true}));
                close();
                sync();
            });

            langPanel.append(item);
        });
    }

    b.setAttribute('aria-controls','tmMobileMenu');

    window.addEventListener('click',e => {
        if (!mobile.matches) return;

        if (b.contains(e.target)) {
            e.preventDefault();
            e.stopImmediatePropagation();
            open('menu');
        } else if (langButton.contains(e.target)) {
            e.preventDefault();
            e.stopImmediatePropagation();
            open('language');
        } else if (opened && !menu.contains(e.target) && !langPanel.contains(e.target)) {
            e.preventDefault();
            e.stopImmediatePropagation();
            close();
        }
    },true);

    document.addEventListener('keydown',e => {
        if (e.key === 'Escape') close();
    });

    mobile.addEventListener('change',close);

    s.addEventListener('change',() => queueMicrotask(sync));

    const observer = new MutationObserver(sync);

    observer.observe(n,{
        childList:true,
        subtree:true,
        characterData:true
    });

    observer.observe(document.documentElement,{
        attributes:true,
        attributeFilter:['lang']
    });

    window.addEventListener('load',sync);

    close();
    sync();
})();

