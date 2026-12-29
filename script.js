document.addEventListener('DOMContentLoaded', () => {

    const callbackForm = document.getElementById('callback-form');
    callbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const d = new FormData(callbackForm);
        alert('Заявка на обратный звонок:\n' +
              'Имя: ' + d.get('name') + '\n' +
              'E-mail: ' + d.get('email') + '\n' +
              'Телефон: ' + d.get('phone') + '\n' +
              'Сообщение: ' + (d.get('message') || '—'));
        callbackForm.reset();
    });

    const subForm = document.getElementById('subscribe-form');
    const resultBox = document.getElementById('subscribe-result');
    const setErr = (id, text) => { document.getElementById(id).textContent = text; };

    subForm.addEventListener('submit', (e) => {
        e.preventDefault();
        ['err-name','err-email','err-age','err-plan','err-agree'].forEach(id => setErr(id, ''));
        let ok = true;

        const name  = document.getElementById('sub-name').value.trim();
        const email = document.getElementById('sub-email').value.trim();
        const age   = document.getElementById('sub-age').value.trim();
        const plan  = document.getElementById('sub-plan').value;
        const agree = document.getElementById('sub-agree').checked;

        if (name.length < 2) { setErr('err-name', 'Введите имя (минимум 2 символа)'); ok = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('err-email', 'Введите корректный e-mail'); ok = false; }
        const ageNum = Number(age);
        if (age === '' || !Number.isInteger(ageNum) || ageNum < 16 || ageNum > 100) {
            setErr('err-age', 'Возраст: целое число от 16 до 100'); ok = false;
        }
        if (!plan)  { setErr('err-plan', 'Выберите тариф'); ok = false; }
        if (!agree) { setErr('err-agree', 'Необходимо согласие'); ok = false; }
        if (!ok) return;

        resultBox.innerHTML =
            '<h3>Данные подписки:</h3>' +
            '<p><b>Имя:</b> ' + name + '</p>' +
            '<p><b>E-mail:</b> ' + email + '</p>' +
            '<p><b>Возраст:</b> ' + ageNum + '</p>' +
            '<p><b>Тариф:</b> ' + plan + '</p>';
        resultBox.style.display = 'block';
        alert('Подписка оформлена для ' + name + ' (' + email + ')');
        subForm.reset();
    });

    const heroTitle = document.querySelector('.hero-title');
    heroTitle.addEventListener('click', () => {
        heroTitle.style.color =
            (heroTitle.style.color === 'rgb(245, 213, 71)') ? '#ffffff' : '#f5d547';
    });

    const phone = document.querySelector('.phone-img');
    let straight = false;
    phone.addEventListener('click', () => {
        straight = !straight;
        phone.style.transform = straight ? 'rotate(0deg) scale(1.05)' : 'rotate(-12deg)';
    });
});