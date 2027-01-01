import PageMetadata from '../components/PageMetadata.jsx'
import { features } from '../config/rollout.js'
const metadata = {
  title: 'Privacy',
  description: 'Learn what information QUBION enquiry forms ask for and how the site handles it.',
}

export default function Privacy() {
  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="section privacy-page" aria-labelledby="privacy-heading">
        <div className="wrap">
          <header className="sec-head">
            <span className="tag">QUBION Technology</span>
            <h1 id="privacy-heading">Privacy</h1>
            <p>Here is what happens when you use our enquiry forms.</p>
          </header>

          <div className="privacy-content">
            <section aria-labelledby="privacy-collect-heading">
              <h2 id="privacy-collect-heading">Information you provide</h2>
              <p>
                The Contact form asks for your name, topic and optional message. The training enquiry form asks for
                your name, organisation, phone number, optional email, learner range and message. The Careers form
                asks for your name, role, background, Java experience, resume link and consent.
              </p>
            </section>

            <section aria-labelledby="privacy-use-heading">
              <h2 id="privacy-use-heading">How enquiry details are used</h2>
              <p>
                When a contact option is available, forms prepare a message for WhatsApp or an email draft. The site
                does not submit or store these enquiry details; you choose whether to send the prepared message.
              </p>
            </section>

            <section aria-labelledby="privacy-payments-heading">
              <h2 id="privacy-payments-heading">Payments and notes</h2>
              <p>
                Payments are made in your own UPI app. This website does not receive or store your payment details. If you send us a screenshot on WhatsApp, we use it only to confirm the payment and to send you the notes.
              </p>
            </section>

            <section aria-labelledby="privacy-delete-heading">
              <h2 id="privacy-delete-heading">Deletion requests</h2>
              <p>
                If you sent information to QUBION in WhatsApp, ask for it to be deleted in the same WhatsApp chat.
              </p>
            </section>

            <section aria-labelledby="privacy-other-heading">
              <h2 id="privacy-other-heading">Other site data</h2>
              <p>This site does not use ads. Learning progress is saved in your browser.</p>
              <p>The Listen player saves your playback speed and last position only in your own browser.</p>
            </section>
            {features.login && (
              <section aria-labelledby="privacy-accounts-heading">
                <h2 id="privacy-accounts-heading">Accounts</h2>
                <p>
                  We collect your email, display name, avatar and the goal you choose. Sign-in is handled by Supabase and the provider you pick (Google, GitHub or LinkedIn). We do not post on your accounts. Ask us on <a href="/contact">/contact</a> to request account deletion.
                </p>
              </section>
            )}
            {import.meta.env.QUBION_COMMENTS_ENABLED && features.comments && (
              <section aria-labelledby="privacy-comments-heading">
                <h2 id="privacy-comments-heading">Comments</h2>
                <p>
                  Comments are handled by Giscus and GitHub. We do not store them on this site. Please read the{' '}
                  <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noopener noreferrer">
                    GitHub privacy statement
                  </a>.
                </p>
              </section>
            )}
          </div>
        </div>
      </section>
    </>
  )
}