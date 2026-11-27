import TextEditor from "@/components/TextEditor";

export default function Home() {
  return (
    <main className="container">
      <h1>ScribeCoach AI</h1>

      <p>
        Dépose ton texte et découvre les erreurs les plus importantes
        à corriger.
      </p>

      <TextEditor />
    </main>
  );
}
