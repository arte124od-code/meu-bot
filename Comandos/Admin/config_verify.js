const Discord = require("discord.js");
const { MessageEmbed, MessageButton, MessageActionRow } = require("discord.js");
const { JsonDatabase } = require("wio.db");
const verify = new JsonDatabase({databasePath:"./database/verify.json"});

module.exports = { 
  name: "config_verify",
  description: "[ 👑 ] Comando de configurar verificação",
  run: async (client, interaction) => {

      if (!interaction.member.permissions.has("Administrator")) {
          interaction.reply({content: `❌`, ephemeral: true})
      } else {

        const embed_verify = new Discord.EmbedBuilder();
try {
    embed_verify.addFields(
        { name: 'Titulo:', value: await verify.get(`titulo_embed`) || `Não Definido`, inline: false },
        { name: 'Cor:', value: await verify.get(`cor_embed`) || `Não Definido` , inline: false },
        { name: 'Descrição:', value: await verify.get(`descricao_embed`) || `Não Definido`, inline: false },
        { name: 'Banner:', value: `${await verify.get(`banner_embed`)}` , inline: false },
        { name: 'Link:', value: `||${await verify.get(`link_verificao`)}||` , inline: false }

    );
} catch (error) {
    console.error("Erro ao obter dados de verificação:", error);
    // Trate o erro conforme necessário
}
        const token = new Discord.ButtonBuilder()
        .setCustomId('alterar_titu')
        .setLabel("Alterar Titulo")
        .setEmoji("<:config2:1216809652629803130>")
        .setStyle("Primary")
        const descricao = new Discord.ButtonBuilder()
        .setCustomId('alterar_desc')
        .setLabel("Alterar Descrição")
        .setEmoji("<:config2:1216809652629803130>")
        .setStyle("Primary")
        const cor_embed = new Discord.ButtonBuilder()
        .setCustomId('alterar_cor')
        .setLabel("Alterar Cor")
        .setEmoji("<:picture:1239063603970183241>")
        .setStyle("Primary")
        const banner_embed = new Discord.ButtonBuilder()
        .setCustomId('alterar_banner')
        .setLabel("Alterar Banner")
        .setEmoji("<:picture:1239063603970183241>")
        .setStyle("Primary")
        const link_verify = new Discord.ButtonBuilder()
        .setCustomId('alterar_link')
        .setLabel("Alterar Link")
        .setEmoji("<:emoji_145:1233886369722404985>")
        .setStyle("Primary")
        let row = new Discord.ActionRowBuilder().addComponents(token,descricao,cor_embed,banner_embed,link_verify);
        interaction.reply({embeds: [embed_verify], components: [row], ephemeral: true})
      }
}}