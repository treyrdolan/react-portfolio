export default function Contact() {
  return (
    <section className="stack">
      <h1>Contact</h1>
      <p>
        For now, this is a simple form UI. Later we can wire it to Formspree,
        Netlify Forms, or your own backend.
      </p>

      <form className="card form" onSubmit={(e) => e.preventDefault()}>
        <label>
          Name
          <input required placeholder="Your name" />
        </label>

        <label>
          Email
          <input required type="email" placeholder="you@email.com" />
        </label>

        <label>
          Message
          <textarea required rows="5" placeholder="What can I help with?" />
        </label>

        <button className="btn" type="submit">Send</button>
      </form>
    </section>
  );
}
