document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('enrollModal');
    const enrollButtons = document.querySelectorAll('.enroll-btn, .btn-main');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('enrollForm');
    const statusMsg = document.getElementById('formStatus');

    // Открытие модалки
    enrollButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Закрытие
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        form.reset();
        statusMsg.textContent = '';
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Отправка формы
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        const formData = {
            name: form.name.value,
            contact: form.contact.value,
            subject: document.title.includes('Математика') ? 'Математика' : 'Информатика',
            message: form.message.value
        };

        try {
            const response = await fetch('/.netlify/functions/send-to-tg', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                statusMsg.style.color = '#10b981';
                statusMsg.textContent = '✅ Заявка успешно отправлена! Скоро свяжемся.';
                setTimeout(closeModal, 3000);
            } else {
                throw new Error('Ошибка сервера');
            }
        } catch (err) {
            statusMsg.style.color = '#ef4444';
            statusMsg.textContent = '❌ Ошибка отправки. Попробуйте позже.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Записаться';
        }
    });
});
