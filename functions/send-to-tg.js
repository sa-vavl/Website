export const handler = async (event, context) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const { name, contact, subject, message } = JSON.parse(event.body);

        const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '7730425200:AAEuEM7tm89UPvwztrIXq0iUCCC1SxA6kW4';
        const CHAT_ID = process.env.TELEGRAM_CHAT_ID || '519047942';

        const text = `🚀 *Новая заявка с сайта!*\n\n` +
                     `👤 *Имя:* ${name}\n` +
                     `📱 *Контакт:* ${contact}\n` +
                     `📚 *Предмет:* ${subject}\n` +
                     `💬 *Сообщение:* ${message || 'Без комментария'}`;

        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text,
                parse_mode: 'Markdown'
            })
        });

        if (response.ok) {
            return {
                statusCode: 200,
                body: JSON.stringify({ message: 'Success' })
            };
        } else {
            const error = await response.json();
            return {
                statusCode: 500,
                body: JSON.stringify({ message: 'TG Error', details: error })
            };
        }
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Server Error', error: err.message })
        };
    }
};
