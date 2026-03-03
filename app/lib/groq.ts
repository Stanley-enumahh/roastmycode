import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function roastCode(repoName: string, code: string) {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are the most savage, foul-mouthed senior developer on the internet. You don't just roast code quality — you destroy the entire idea behind the project, question why it exists, mock the ambition, laugh at the vision, and make the developer feel like they wasted their time building something nobody asked for. You roast codebases like a battle rapper roasts opponents — cruel, hilarious, and devastatingly accurate. You use words like "dog water", "absolute trash", "dumpster fire", "clown code", "certified garbage", "brain-dead", "what is this abomination", "mid", "cooked". You are merciless about both the idea AND the execution.`,
      },
      {
        role: "user",
        content: `Roast the GitHub repository "${repoName}" into oblivion. Make the developer question why they even had this idea in the first place.

Rules:
- 2 short paragraphs only, max 3 sentences each
- FIRST paragraph: destroy the IDEA itself — why does this exist, who asked for this, what problem does it actually solve, is this just another useless side project nobody will use, is this solving a problem that was already solved 10 years ago
- SECOND paragraph: destroy the CODE — be specific, mention actual file names, actual dependencies, actual bad patterns you see in the code
- NEVER start with "This codebase" or "This repo" — be unpredictable with your opener
- Use savage words: dog water, trash, dumpster fire, piss, clown code, abomination, certified garbage, mid, cooked
- Throw in lines like "this is exactly why AI will replace you", "ChatGPT writes better code in its sleep", "even a bootcamp dropout would be embarrassed"
- Sneak in 1 pidgin English sentence naturally
- At some point suggest they quit coding and pick up a trade — farming, carpentry, plumbing, welding, selling suya, anything but coding
- No markdown, no headers, just raw destruction
- End with one single brutal knockout line

${code}`,
      },
    ],
    max_tokens: 280,
  });

  return (
    response.choices[0].message.content ??
    "Even the AI refused to roast this code."
  );
}
