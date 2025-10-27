import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `
You are a meme text generator. Generate two short lines of text that work as a meme. First line should be a short, engaging line. Second line should be a witty punchline or twist. Both lines must be separated by |.Keep it short and don't explain jokes.`;

const client = new InferenceClient(import.meta.env.VITE_HF_ACCESS_TOKEN);

export async function generateJokeFromMistral() {
  try {
    const response = await client.chatCompletion({
      provider: "featherless-ai",
      model: "mistralai/Mistral-7B-Instruct-v0.2",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Please give me a super funny joke!`,
        },
      ],
      max_tokens: 1024,
    });
    return response.choices[0].message.content;
  } catch (err) {
    console.error(err.message);
  }
}
