export default function FeedbackCard({ data }) {
  return (
    <div className="card">
      <h3>{data.type}</h3>

      <p>
        <strong>Explication :</strong>
        {data.explanation}
      </p>

      <p>
        <strong>Indice :</strong>
        {data.hint}
      </p>

      <p>
        <strong>Question :</strong>
        {data.question}
      </p>
    </div>
  );
}
