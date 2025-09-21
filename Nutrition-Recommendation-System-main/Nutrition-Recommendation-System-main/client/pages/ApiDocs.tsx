export default function ApiDocs() {
  return (
    <div className="prose prose-slate max-w-none">
      <h1>API v1</h1>
      <p className="lead">
        JSON REST endpoints for integrating the Nutrition Recommendation System.
      </p>
      <h2>Endpoints</h2>
      <ul>
        <li>
          <code>POST /api/v1/profile</code> — Create or update user profile
        </li>
        <li>
          <code>POST /api/v1/analyze</code> — Submit diet + symptoms + labs and
          return JSON report
        </li>
        <li>
          <code>
            GET /api/v1/report/{"{"}user_id{"}"}
          </code>{" "}
          — Retrieve last report
        </li>
      </ul>
      <h2>Auth</h2>
      <p>
        Optional token-based auth via{" "}
        <code>Authorization: Bearer &lt;token&gt;</code>.
      </p>
      <h2>Notes</h2>
      <ul>
        <li>
          Responses are deterministic for rule-based engine and &lt; 2s on
          typical payloads.
        </li>
        <li>
          Do not send PHI without user consent. Provide delete requests to
          remove data.
        </li>
      </ul>
    </div>
  );
}
