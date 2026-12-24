import type { Metadata } from "next";
import Footer from "../Footer";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy — Equal Horizons",
  description: "How Equal Horizons handles information when you visit the website, contact us, or donate through HCB.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="shell">
          <p className="section-label">Equal Horizons</p>
          <h1>Privacy policy</h1>
          <p>What information may be handled when you visit our site, contact us, or make a donation.</p>
          <p className="privacy-updated">Last updated: December 24, 2026</p>
        </div>
      </section>

      <article className="privacy-content shell">
        <h2>About this policy</h2>
        <p>
          This policy describes the Equal Horizons website at equalhorizons.tech. The site provides public information and learning resources. You can read the site and use its course quiz without creating an account or submitting information to us.
        </p>

        <h2>Information handled when you visit</h2>
        <p>
          When your browser requests a page, our hosting and security infrastructure may process standard technical details such as your IP address, browser and device information, the page requested, the time of the request, and the page that referred you. These details help deliver the site, protect it, and diagnose problems. Log collection and retention depend on the providers and configuration used to host the site.
        </p>
        <p>
          Our stylesheets load fonts from Google Fonts. Your browser contacts Google to request the font files, so Google may receive your IP address and technical request information. Learn more in the <a href="https://policies.google.com/privacy">Google Privacy Policy</a> and the <a href="https://developers.google.com/fonts/faq">Google Fonts FAQ</a>.
        </p>
        <p>
          The site does not currently include an analytics service, advertising pixel, account system, comments, or an on-site contact form. The donation embed described below is operated by a third party and may use its own technologies.
        </p>

        <h2>If you email us</h2>
        <p>
          If you choose the Contact link, your email application sends your message to <a href="mailto:equalhorizonsinc@gmail.com">equalhorizonsinc@gmail.com</a>. We receive the email address and any information you include so we can read and respond. Messages remain in our email service for as long as needed to handle the request and keep appropriate organizational records.
        </p>

        <h2>Donations through HCB</h2>
        <p>
          The donation form on our homepage and the Donate link take you to HCB, Hack Club’s fiscal sponsorship platform. Donations for Equal Horizons are handled through The Hack Foundation (EIN 81-2908499). HCB and its payment partners operate the checkout and may collect donor contact, billing, payment, transaction, and technical information to process gifts, issue receipts, prevent fraud, and meet legal requirements. We do not receive or store full payment-card numbers on this website. Depending on your gift and HCB settings, our project administrators may be able to see donation details such as your name, email address, amount, and designation.
        </p>
        <p>
          HCB’s own privacy notice and platform terms govern information handled in its checkout and services. Review the <a href="https://hackclub.com/privacy-and-terms">Hack Club Privacy Notice and Terms</a>, the <a href="https://hackclub.com/fiscal-sponsorship">HCB fiscal sponsorship information</a>, or the <a href="https://help.hcb.hackclub.com/en/collections/19657947-receiving-money-donations">HCB donations support guide</a>. Contact HCB for requests about donor records, receipts, refunds, or payment details.
        </p>

        <h2>Cookies and similar technologies</h2>
        <p>
          The site does not currently use its own analytics or advertising cookies. The embedded HCB donation form is third-party content, and HCB or its payment partners may use cookies or similar technologies as described in their own policies. Your browser settings can provide more information or controls for cookies.
        </p>

        <h2>How information may be used or shared</h2>
        <p>
          We use information sent directly to us to respond to messages and maintain the site. Technical information may be processed by hosting, security, and infrastructure providers to operate the site. Email is provided through Google. Donation information is handled through HCB and its service providers as described above. We do not use this website to sell personal information or to run targeted advertising.
        </p>
        <p>
          We may disclose information if we reasonably believe disclosure is required by law or is needed to protect the rights, safety, and security of people or services.
        </p>

        <h2>Retention and security</h2>
        <p>
          We keep email correspondence and any information we can access through HCB only as long as needed for the purpose it was provided, organizational recordkeeping, and applicable legal requirements. HCB and infrastructure providers set their own retention periods for information they control. We take reasonable steps to protect information we handle, but no online service can guarantee perfect security.
        </p>

        <h2>Your choices and requests</h2>
        <p>
          You can ask us about information you sent directly to Equal Horizons, or request that we correct or delete it, by emailing <a href="mailto:equalhorizonsinc@gmail.com">equalhorizonsinc@gmail.com</a>. Rights may depend on the law that applies to you and the information involved. For information held by HCB or its payment partners, contact HCB through its <a href="https://help.hcb.hackclub.com/en/collections/19657947-receiving-money-donations">support center</a>.
        </p>

        <h2>Children’s privacy</h2>
        <p>
          Our learning pages do not require visitors to submit personal information. We do not knowingly collect personal information directly from children under 13 through this website. If you believe a child has sent personal information to us, please email us so we can review and address the request. HCB’s donation services are governed by HCB’s own age and privacy terms.
        </p>

        <h2>Changes and contact</h2>
        <p>
          We may update this policy when our site or data practices change. We will post the updated policy here and revise the date above. Questions about this policy can be sent to <a href="mailto:equalhorizonsinc@gmail.com">equalhorizonsinc@gmail.com</a>.
        </p>
      </article>

      <Footer />
    </main>
  );
}
