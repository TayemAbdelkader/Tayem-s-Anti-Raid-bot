const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

const TARGET_CHANNEL = "1489312804703047680"; // replace this

client.on("clientReady", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    if (message.channel.id !== TARGET_CHANNEL) return;

    try {
        const member = await message.guild.members.fetch(message.author.id);

        if (!member.bannable) {
            console.log(`Cannot ban ${member.user.tag}`);
            return;
        }

        // 🚫 Ban + delete messages (last 7 days)
        await member.ban({
            reason: "Sent message in restricted channel",
            deleteMessageSeconds: 60 * 60 * 24 * 7 // 7 days
        });

        console.log(`Banned ${member.user.tag} and deleted messages`);
    } catch (err) {
        console.error("Ban error:", err);
    }
});

client.login(process.env.TOKEN);
