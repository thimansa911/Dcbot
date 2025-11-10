// Load environment variables
require("dotenv").config();

// Import discord.js and SAMP query
const { Client, GatewayIntentBits } = require("discord.js");
const SAMPQuery = require("samp-query");
const express = require("express"); // For web server

// Create Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// SAMP server info
const SAMP_IP = "play.uifserver.net"; // replace if needed
const SAMP_PORT = 7776;

// ----------------- Web server (keep bot alive) -----------------
const app = express();

app.get("/", (req, res) => {
    res.send("✅ Bot is running!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Web server running on port ${PORT}`));

// ----------------- Discord bot events -----------------
client.once("ready", () => {
    console.log(`✅ Logged in as ${client.user.tag}`);
    client.user.setActivity("Type /help when you need help");
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith("/")) return;

    const command = message.content.slice(1).toLowerCase();

    // Help command
    if (command === "help") {
        message.reply(
`📘 **Commands**
/help - show commands
/vips - show which level vips we are sell here
/staff - show our staff
/howtobuyvip - will explain it`
        );
    }

    if(command === "vips"){
        message.reply(
          `🌟 **VIP Levels**
            VIP bronze  - 50 M
            VIP silver  - 100 M
            VIP gold    - 200 M
            VIP diamond - 500 M`
        );
    }

    if( command === "staff"){
    message.reply(`👮‍♂️ **Staff Members** - Part_2 and Marshmello`)
 }

 if(command === "howtobuyvip"){
    message.reply(` 1. Go to the server-info channel and look you have complete your requirements
                    2. You need enough game money
                    3. If you have above tell two things you can contact @staff members for get your vip, thank you :)`);
}

});

 

// Login the bot
client.login(process.env.DISCORD_TOKEN)
    .then(() => console.log("Login successful!"))
    .catch(console.error);
