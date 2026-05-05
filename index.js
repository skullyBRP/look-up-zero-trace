require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");
const express = require("express");

// 🛑 Anti-crash protection
process.on("uncaughtException", err => {
  console.error("Uncaught Exception:", err);
});

process.on("unhandledRejection", err => {
  console.error("Unhandled Rejection:", err);
});

// 🌐 Webserver (Render fix)
const app = express();
app.get("/", (req, res) => {
  res.send("Bot is alive");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log("Web server running on port " + PORT);
});

// 🤖 Discord client
const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ✅ Bot ready
client.on("clientReady", () => {
  console.log("Lookup Bot is online!");
});

// 🔥 Slash command handler (100% safe)
client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  try {
    // 🔥 ALTIJD deferen → voorkomt timeout
    await interaction.deferReply({ flags: 64 });

    // =======================
    // /setinfo
    // =======================
    if (interaction.commandName === "setinfo") {

      // 👉 jouw logic hier
      await interaction.editReply("✅ Info succesvol ingesteld!");
      return;
    }

    // =======================
    // /lookup
    // =======================
    if (interaction.commandName === "lookup") {

      // 👉 voorbeeld lookup
      await interaction.editReply("🔍 Lookup resultaat hier!");
      return;
    }

    // =======================
    // onbekend command
    // =======================
    await interaction.editReply("❌ Onbekend command.");

  } catch (error) {
    console.error("COMMAND ERROR:", error);

    try {
      if (interaction.deferred || interaction.replied) {
        await interaction.editReply("❌ Er ging iets mis.");
      } else {
        await interaction.reply({ content: "❌ Er ging iets mis.", flags: 64 });
      }
    } catch (err) {
      console.error("REPLY ERROR:", err);
    }
  }
});

// 🔑 Login met extra check
if (!process.env.TOKEN) {
  console.error("❌ TOKEN ontbreekt in environment variables!");
  process.exit(1);
}

client.login(process.env.TOKEN);