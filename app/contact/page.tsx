import LegalPage from "../components/LegalPage";

export default function Contact() {
  return (
    <LegalPage title="Contact">
      <p>
        For questions, business inquiries, support, or affiliate-related
        questions, please contact us by email.
      </p>

      <h2>Email</h2>
      <p>
        <a href="mailto:your-email@example.com" style={{ color: "#93c5fd" }}>
          maikelnaranjo34@gmail.com
        </a>
      </p>

      <h2>Response Time</h2>
      <p>
        We try to respond to legitimate inquiries as soon as possible. Please
        include enough detail in your message so we can understand your request.
      </p>
    </LegalPage>
  );
}