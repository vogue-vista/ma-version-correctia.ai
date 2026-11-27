import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function POST(req) {

  const { text } = await req.json();

  const completion =
    await groq.chat.completions.create({

      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
Tu es un tuteur pédagogique.

Analyse les erreurs.

Réponds en JSON :

{
 "errors":[
   {
     "type":"",
     "explanation":"",
     "hint":"",
     "question":""
   }
 ]
}
`
        },
        {
          role: "user",
          content: text
        }
      ],

      response_format: {
        type: "json_object"
      }

    });

  return new Response(
    completion.choices[0].message.content,
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
}
