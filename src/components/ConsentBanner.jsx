import { useEffect, useState } from 'react';
import { readConsent, writeConsent, DENIED } from '../lib/analytics';

const GRANTED = {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted',
};

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState(DENIED);

  useEffect(() => {
    if (!readConsent()) setOpen(true);
  }, []);

  if (!open) return null;

  const commit = (state) => {
    writeConsent(state);
    setOpen(false);
  };

  const toggle = (key) =>
    setDraft((d) => ({ ...d, [key]: d[key] === 'granted' ? 'denied' : 'granted' }));

  return (
    <aside className="consent" role="dialog" aria-label="Cookie preferences">
      <h3>Choose what we can track</h3>
      <p>
        Nothing is stored until you decide. Marketing cookies let partner sites
        get credit when they send you here; analytics cookies tell us which
        pages people actually use.
      </p>

      {custom && (
        <div className="toggles">
          {[
            ['ad_storage', 'Advertising cookies', 'Stores the identifier that credits a referring partner.'],
            ['ad_user_data', 'Share user data with partners', 'Sends a hashed email so a signup can be matched to a click.'],
            ['ad_personalization', 'Personalised advertising', 'Allows tailored ads based on what you viewed.'],
            ['analytics_storage', 'Analytics cookies', 'Counts visits and page views.'],
          ].map(([key, label, help]) => (
            <label className="toggle" key={key}>
              <input
                type="checkbox"
                checked={draft[key] === 'granted'}
                onChange={() => toggle(key)}
              />
              <div>
                {label}
                <span>{help}</span>
              </div>
            </label>
          ))}
        </div>
      )}

      <div className="consent-actions">
        <button className="btn" onClick={() => commit(GRANTED)}>Accept all</button>
        <button className="btn ghost" onClick={() => commit(DENIED)}>Reject all</button>
        {custom ? (
          <button className="btn ghost" onClick={() => commit(draft)}>Save choices</button>
        ) : (
          <button className="btn ghost" onClick={() => setCustom(true)}>Customize</button>
        )}
      </div>
    </aside>
  );
}
