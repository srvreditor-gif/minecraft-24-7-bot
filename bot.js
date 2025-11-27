// bot.js

// سحب المتغيرات السرية من بيئة التشغيل (Railway)
const {
    TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID,
    MINECRAFT_IP,
    MINECRAFT_PORT,
    MINECRAFT_USERNAME
} = process.env;

// التحقق من المتغيرات
if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID || !MINECRAFT_IP) {
    console.error("يرجى إعداد جميع متغيرات البيئة.");
    process.exit(1);
}

// استيراد المكتبات
const mineflayer = require('mineflayer');
const TelegramBot = require('node-telegram-bot-api');

// تهيئة بوت التليجرام
const botTelegram = new TelegramBot(TELEGRAM_BOT_TOKEN, {polling: true});
let botMinecraft = null;

// وظيفة إرسال رسائل التليجرام
function sendMessage(message) {
    botTelegram.sendMessage(TELEGRAM_CHAT_ID, message);
}

// إنشاء بوت ماين كرافت
function createMinecraftBot() {
    sendMessage("جارٍ الاتصال بسيرفر ماين كرافت...");
    
    // إعدادات الاتصال
    botMinecraft = mineflayer.createBot({
        host: MINECRAFT_IP,
        port: parseInt(MINECRAFT_PORT || '25565'),
        username: MINECRAFT_USERNAME || 'PowerBot',
        version: false
    });

    // أحداث الاتصال الناجح
    botMinecraft.on('spawn', () => {
        sendMessage(`✅ البوت (${botMinecraft.username}) دخل السيرفر!`);
    });

    // أحداث فصل الاتصال
    botMinecraft.on('end', (reason) => {
        sendMessage(`❌ تم فصل البوت. السبب: ${reason}`);
        botMinecraft = null;
    });

    // أحداث الأخطاء
    botMinecraft.on('error', (err) => {
        sendMessage(`🚨 حدث خطأ: ${err.message}`);
    });
}

// قطع اتصال بوت ماين كرافت
function disconnectMinecraftBot() {
    if (botMinecraft) {
        botMinecraft.quit();
        botMinecraft = null;
        sendMessage("🛑 تم فصل البوت عن السيرفر بنجاح.");
    } else {
        sendMessage("🚫 البوت غير متصل حالياً.");
    }
}

// أوامر التليجرام
botTelegram.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    // رفض أي محادثة ليست من المالك (للحماية)
    if (String(chatId) !== TELEGRAM_CHAT_ID) {
        botTelegram.sendMessage(chatId, "أنا بوت خاص ولا أستجيب إلا للمالك.");
        return;
    }

    if (text === '/connect') {
        if (!botMinecraft) {
            create

