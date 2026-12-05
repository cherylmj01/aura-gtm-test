import { useState } from 'react';
import { push, makeLeadId, getClickId } from '../lib/analytics';

const CATEGORIES = ['Wardrobe edit', 'Single occasion', 'Home styling'];

export default function Lead() {
  const [form, setForm] = useState({ name: '', email: '', category: CATEGORIES[0], notes: '' });
  const [done, setDone] = useState(null);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = () => {
    if (!form.email.includes('@') || !form.name.trim()) return;
    const leadId = makeLeadId();

    push({
      event: 'lead_form_submitted',
      lead: {
        lead_id: leadId,
        category: form.category,
        status: 'pending',
      },
      click_id: getClickId(),
    });

    setDone(leadId);
  };

  if (done) {
    return (
      <div className="page shell narrow">
        <h1>Booking received</h1>
        <p>A stylist replies within two working days.</p>
        <div className="receipt">
          <div className="receipt-row"><span>Lead ID</span><span className="code">{done}</span></div>
          <div className="receipt-row"><span>Category</span><span>{form.category}</span></div>
          <div className="receipt-row"><span>Status</span><span>pending</span></div>
        </div>
        <p className="hint">
          Event name: <code className="code">lead_form_submitted</code>. Useful for
          testing a fixed-payout or non-monetary conversion.
        </p>
      </div>
    );
  }

  return (
    <div className="page shell narrow">
      <h1>Book a stylist</h1>
      <p>Forty-five minutes, no charge, in person or over video.</p>

      <div className="field">
        <label htmlFor="lname">Name</label>
        <input id="lname" value={form.name} onChange={set('name')} autoComplete="name" />
      </div>

      <div className="field">
        <label htmlFor="lemail">Email</label>
        <input id="lemail" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
      </div>

      <div className="field">
        <label htmlFor="cat">What do you need help with</label>
        <select id="cat" value={form.category} onChange={set('category')}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="field">
        <label htmlFor="notes">Anything we should know</label>
        <textarea id="notes" value={form.notes} onChange={set('notes')} />
      </div>

      <button className="btn wide" onClick={submit}>Request a booking</button>
    </div>
  );
}
