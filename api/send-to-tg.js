export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { name, contact, subject, message } = req.body;

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '7730425200:AAEuEM7tm89UPvwztrIXq0iUCCC1SxA6kW4';
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID || '519047942';

    if (!CHAT_ID) {
        return res.status(500).json({ message: 'Chat ID not configured' });
    }

    const text = `🚀 *Новая заявка с сайта!*\n\n` +
                 `👤 *Имя:* ${name}\n` +
                 `📱 *Контакт:* ${contact}\n` +
                 `📚 *Предмет:* ${subject}\n` +
                 `💬 *Сообщение:* ${message || 'Без комментария'}`;

    try {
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
            return res.status(200).json({ message: 'Success' });
        } else {
            const error = await response.json();
            return res.status(500).json({ message: 'TG Error', details: error });
        }
    } catch (err) {
        return res.status(500).json({ message: 'Server Error', error: err.message });
    }
}
