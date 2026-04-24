import OpenAI from 'openai';
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function identifyCardFromImage(imageUrl: string) {
  const response = await client.responses.create({
    model: 'gpt-4.1-mini',
    input: [{ role: 'user', content: [
      { type: 'input_text', text: 'Identify this sports card. Return JSON: player, sport, team, year, brand, setName, cardNumber, parallel, rookie, autograph, serialNumber, confidence, title.' },
      { type: 'input_image', image_url: imageUrl }
    ] }]
  });
  const text = response.output_text || '{}';
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}
