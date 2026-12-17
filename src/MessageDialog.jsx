import { useState } from "react";
import { profile } from "./content.js";
import { Arrow } from "./Icons.jsx";

export default function MessageDialog({ dialogRef }) {
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const { topic, message } = event.currentTarget.elements;
    const body = message.value.trim();
    if (!body) {
      message.setCustomValidity("Write a message first.");
      message.reportValidity();
      return;
    }

    if (event.nativeEvent.submitter?.value === "copy") {
      try {
        await navigator.clipboard.writeText(body);
        setStatus("Message copied.");
      } catch {
        message.select();
        setStatus("Message selected. Use your device’s Copy command.");
      }
      return;
    }

    const target = `mailto:${profile.email}?subject=${encodeURIComponent(topic.value)}&body=${encodeURIComponent(body)}`;
    if (target.length > 2000) {
      setStatus(
        "This draft may be too long for an email link. Copy the message into your email app instead.",
      );
      return;
    }
    setStatus(
      "If your email app didn’t open, copy the message and email me directly.",
    );
    window.location.href = target;
  }

  return (
    <dialog
      ref={dialogRef}
      className="message"
      aria-labelledby="message-title"
      onClose={() => setStatus("")}
    >
      <button
        className="dismiss"
        type="button"
        aria-label="Close"
        onClick={() => dialogRef.current.close()}
      >
        ×
      </button>
      <h2 id="message-title">Write to Het</h2>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <form method="dialog" onSubmit={submit} onInput={() => setStatus("")}>
        <label htmlFor="topic">Subject</label>
        <select id="topic" name="topic">
          <option>Hello Het</option>
          <option>Early childhood education</option>
          <option>Work opportunity</option>
          <option>Creative collaboration</option>
          <option>Web project</option>
        </select>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          maxLength="1200"
          onInput={(event) => event.target.setCustomValidity("")}
        />
        <p>
          Your draft stays on this page until you copy it or open your email
          app. Review and send it there.
        </p>
        <div className="draft-actions">
          <button className="button button-primary" type="submit">
            Open email app <Arrow diagonal />
          </button>
          <button className="text-link" type="submit" value="copy">
            Copy message
          </button>
        </div>
        <p role="status">{status}</p>
      </form>
    </dialog>
  );
}
