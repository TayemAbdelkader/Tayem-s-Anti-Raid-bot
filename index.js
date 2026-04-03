const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ],
});

const TARGET_CHANNEL = "1489312804703047680"; // replace with your channel ID

// ✅ Fixed ready event
client.once("clientReady", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
    console.log("📩 Message received:", message.content);
    console.log("📍 Channel ID:", message.channel.id);

    // ignore bots
    if (message.author.bot) return;

    // only target channel
    if (message.channel.id !== TARGET_CHANNEL) {
        console.log("❌ Wrong channel");
        return;
    }

    try {
        const member = await message.guild.members.fetch(message.author.id);

        console.log("👤 Target user:", member.user.tag);
        console.log("🔨 Bannable:", member.bannable);

        // check if bot can ban
        if (!member.bannable) {
            console.log(`⚠️ Cannot ban ${member.user.tag}`);
            return;
        }

        // ban user
        await member.ban({
            reason: "Sent message in restricted channel"
        });

        console.log(`✅ Banned ${member.user.tag}`);
    } catch (err) {
        console.error("🚨 Ban error:", err);
    }
});

client.login(process.env.TOKEN);