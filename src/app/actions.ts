"use server";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const discordWebhook = process.env.DISCORD_WEBHOOK_URL!; 

const supabase = createClient(supabaseUrl, supabaseKey);

export async function sendMessage(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, error: "Preencha todos os campos." };
  }

  const { error: dbError } = await supabase
    .from("messages")
    .insert({ name, email, content: message });

  if (dbError)
    return { success: false, error: "Erro ao salvar banco de dados." };

  if (discordWebhook) {
    try {
      await fetch(discordWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: "📬 Novo contato recebido! <@617362818299199498>",
          embeds: [
            {
              title: "Contato pelo Portfólio",
              color: 5814783,
              fields: [
                { name: "Nome", value: name, inline: true },
                { name: "Email", value: email, inline: true },
                { name: "Mensagem", value: message },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });
    } catch (err) {
      console.error("Erro no Discord Webhook", err);
    }
  }

  return { success: true };
}
