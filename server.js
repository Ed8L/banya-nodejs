const TelegramBot = require('node-telegram-bot-api');

require('dotenv').config()

const bot = new TelegramBot(process.env.API_KEY_BOT, {

    polling: true

});

bot.on("polling_error", err => console.log(err.data));

bot.deleteMyCommands();

bot.onText(/\/roast (.+)/, (msg, match) => {

    console.log(msg);

    const chatId = msg.chat.id;
    const resp = match[1];

    const roastMessage = getRoast(resp);

    bot.sendMessage(chatId, roastMessage);

})


/** ------------------------------------------------------------------------------------------ */

const fs = require('fs');
const path = require('path');

const ROASTS_FILE = path.join(__dirname, 'roasts.json');

function getRoast(name)
{
    // Read the file
    let roastsData = JSON.parse(fs.readFileSync(ROASTS_FILE, 'utf8'));

    // Filter unused roasts
    let unused = roastsData.filter(r => !r.used);

    console.log('unused.length: ' + unused.length);

    if (unused.length === 0) {
        return "Roasts are out. Wait for more";
    }

    // Pick random roast
    let randomIndex = Math.floor(Math.random() * unused.length);
    let roast = unused[randomIndex];

    // Mark as used
    roastsData[roastsData.indexOf(roast)].used = true;

    // Save back to file
    fs.writeFileSync(ROASTS_FILE, JSON.stringify(roastsData, null, 2));

    // Replace placeholder with name
    return roast.text.replace("{name}", name);
}