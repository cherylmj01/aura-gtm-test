import { useState } from 'react';
import { push, sha256, makeCustomerId, getClickId } from '../lib/analytics';

export default function Signup({ onIdentify }) {
  const [form, setForm] = useState({ name: '', email: '' });
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    if (!form.email.includes('@') || !form.name.trim()) return;
    setBusy(true);

    const customerId = makeCustomerId();
    const emailHash = await sha256(form.email);

    push({
      event: 'user_signup',
      user: {
        customer_id: customerId,
        customer_email_hash: emailHash,
        customer_email: form.email,
      },
      click_id: getClickId(),
    });

    onIdentify({ customerId, emailHash });
    setDone({ customerId, emailHash });
    setBusy(false);
  };

  if (done) {
    return (
      <div className="page shell narrow">
        <h1>Account created</h1>
        <p>These are the values that went to the dataLayer.</p>
        <div className="receipt">
          <div className="receipt-row"><span>Customer ID</span><span className="code">{done.customerId}</span></div>
          <div className="receipt-row"><span>Email, SHA-256</span></div>
          <div className="receipt-row"><span className="code">{done.emailHash}</span></div>
        </div>
        <p className="hint">
          Event name: <code className="code">user_signup</code>. The hash is
          computed in the browser from the lowercased, trimmed address.
        </p>
      </div>
    );
  }

  return (
    <div className="page shell narrow">
      <h1>Create an account</h1>
      <p>Order history, saved sizes, and first access when something restocks.</p>

      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" value={form.name} onChange={set('name')} autoComplete="name" />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
        <p className="hint">Hashed with SHA-256 before it reaches the dataLayer.</p>
      </div>

      <button className="btn wide" onClick={submit} disabled={busy}>
        {busy ? 'Creating account' : 'Create account'}
      </button>
    </div>
  );
}
