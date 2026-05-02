const Discord = require("discord.js")
const {JsonDatabase} = require("wio.db");
const verify = new JsonDatabase({databasePath:"./database/verify.json"});

module.exports = { 
  name: "verify",
  description: "[ 🤖 ] Envie o Sistema de Verificação.",
  run: async (client, interaction) => {

      if (!interaction.member.permissions.has("Administrator")) {
          interaction.reply({content: `❌`, ephemeral: true})
      } else {

        const url = verify.get(`link_verificao`) || `https://discord.com/oauth2/authorize?client_id=1230958939613565019&redirect_uri=https://restorecord.com/api/callback&response_type=code&scope=identify+guilds.join&state=1191154517568405504`;
        const embed_verify = new Discord.EmbedBuilder()
        .setTitle(verify.get(`titulo_embed`) || `Não Definido`)
        .setColor(verify.get(`cor_embed` || `Random`))
        .setDescription(verify.get(`descricao_embed`) || `Não Definido`)
        .setImage(verify.get(`banner_embed`) || undefined );
        const link_verificao = new Discord.ButtonBuilder()
        .setURL(url)
        .setLabel("Verifica-se")
        .setStyle("Link")
        let row = new Discord.ActionRowBuilder().addComponents(link_verificao);
        interaction.reply({content: `✅`, ephemeral: true})
        interaction.channel.send({embeds: [embed_verify], components: [row]})

      }
}}