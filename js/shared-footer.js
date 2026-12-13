(() => {
    const footer = document.querySelector('.tm-unified-footer');
    const select = document.querySelector('.shared-language');

    if (!footer) return;

    const translations = {
        en: [
            'Your trusted truck partner in East Africa for trucks, spare parts, repairs and technical services.',
            'Quick Links',
            'Contact Details',
            'Home',
            'About Us',
            'New Spare Parts',
            'Quality Used Spare Parts',
            'Our Services',
            'Customer Reviews',
            'Training',
            'Announcements',
            'Contact Us',
            "All Rights Reserved."
        ],
        rw: [
            'Umufatanyabikorwa wizewe muri Afurika y\'Iburasirazuba mu makamyo, piyese, gusana no gutanga serivisi za tekiniki.',
            'Amapaji y\'ingenzi',
            'Aho waturonkera',
            'Ahabanza',
            'Abo turi bo',
            'Piyese nshya',
            'Piyese nziza zakoreshejwe',
            'Serivisi zacu',
            'Ubuhamya bw\'abakiriya',
            'Amahugurwa',
            'Amatangazo',
            'Twandikire',
            "Uburenganzira bwose burabitswe."
        ],
        fr: [
            'Votre partenaire de confiance en Afrique de l’Est pour les camions, les pièces détachées, les réparations et les services techniques.',
            'Liens rapides',
            'Coordonnées',
            'Accueil',
            'À propos',
            'Pièces neuves',
            'Pièces d’occasion de qualité',
            'Nos services',
            'Avis clients',
            'Formation',
            'Annonces',
            'Contact',
            "Tous droits réservés."
        ],
        sw: [
            'Mshirika wako wa kuaminika Afrika Mashariki kwa malori, vipuri, matengenezo na huduma za kiufundi.',
            'Viungo muhimu',
            'Mawasiliano',
            'Mwanzo',
            'Kuhusu sisi',
            'Vipuri vipya',
            'Vipuri bora vilivyotumika',
            'Huduma zetu',
            'Maoni ya wateja',
            'Mafunzo',
            'Matangazo',
            'Wasiliana nasi',
            "Haki zote zimehifadhiwa."
        ],
        zh: [
            '您在东非值得信赖的卡车、零配件、维修及技术服务合作伙伴。',
            '快速链接',
            '联系方式',
            '首页',
            '关于我们',
            '新配件',
            '优质二手配件',
            '我们的服务',
            '客户评价',
            '培训',
            '公告',
            '联系我们',
            "保留所有权利。"
        ]
    };

    function update() {
        const lang = select?.value || document.documentElement.lang || 'en';
        const t = translations[lang] || translations.en;

        footer.querySelectorAll('[data-uf]').forEach(el => {
            const value = t[Number(el.dataset.uf)];

            if (value !== undefined && el.textContent !== value) {
                el.textContent = value;
            }
        });

        const year = String(new Date().getFullYear());

        footer.querySelectorAll('[data-uf-year]').forEach(el => {
            if (el.textContent !== year) el.textContent = year;
        });
    }

    select?.addEventListener('change', () => queueMicrotask(update));

    new MutationObserver(update).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
    });

    window.addEventListener('load', update);
    update();
})();