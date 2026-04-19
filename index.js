require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

console.log("🚀 SwapzyCrypto Bot Started");

// START MENU
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, `
🚀 Welcome to SwapzyCrypto

Choose an option below:
`, {
    reply_markup: {
      keyboard: [
        ["💰 Buy Crypto", "💸 Sell Crypto"],
        ["📊 Balance", "📞 Support"]
      ],
      resize_keyboard: true
    }
  });
});

// HANDLE BUTTONS
bot.on('message', (msg) => {
  const text = msg.text;

  if (text === "💰 Buy Crypto") {
    bot.sendMessage(msg.chat.id, `
💰 BUY USDT

Send 15 USDT to:

TXXXXXXXXXXXX

After payment click below 👇
`, {
      reply_markup: {
        inline_keyboard: [
          [{ text: "✅ I Paid", callback_data: "paid" }]
        ]
      }
    });
  }

  if (text === "💸 Sell Crypto") {
    bot.sendMessage(msg.chat.id, `
💸 SELL USDT

Send your USDT to:

TXXXXXXXXXXXX

Then send TXID here.
`);
  }

  if (text === "📊 Balance") {
    bot.sendMessage(msg.chat.id, `
📊 Your balance: 0 USDT
`);
  }

  if (text === "📞 Support") {
    bot.sendMessage(msg.chat.id, `
📞 Contact support: @yourusername
`);
  }
});

// PAYMENT BUTTON
bot.on("callback_query", (query) => {
  if (query.data === "paid") {
    bot.sendMessage(query.message.chat.id, `
⏳ Payment under verification

Please wait 5–10 minutes.
`);

    // SEND TO ADMIN
    bot.sendMessage(process.env.ADMIN_ID, `
💰 New Payment Request

User: @${query.from.username || "unknown"}
ID: ${query.from.id}
`);
  }
});