import LegalPage from "../components/LegalPage";

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This website provides domain availability search tools and related
        resources. We respect your privacy and aim to collect only the
        information necessary to operate and improve this website.
      </p>

      <h2>Information We May Collect</h2>
      <p>
        We may collect basic usage information such as pages visited, searches
        performed, browser type, device information, and general analytics data.
        If you contact us, we may collect your name, email address, and message.
      </p>

      <h2>Domain Searches</h2>
      <p>
        When you search for a domain, the domain query may be processed by our
        website and/or third-party domain availability services. Do not enter
        sensitive personal information into the domain search box.
      </p>

      <h2>Affiliate Links</h2>
      <p>
        This website may contain affiliate links. If you click an affiliate link
        and make a purchase, we may receive a commission at no additional cost to
        you.
      </p>

      <h2>Third-Party Services</h2>
      <p>
        We may use third-party services for hosting, analytics, domain
        availability checks, and affiliate tracking. These services may process
        data according to their own privacy policies.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about this Privacy Policy, please contact us
        through the contact page.
      </p>
    </LegalPage>
  );
}