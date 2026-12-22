import React, { useState } from 'react';

/**
 * "Okie for teams" waitlist. Submits to Netlify Forms (form name below).
 * Netlify only detects forms in static HTML, and folio's pages are served by the
 * Next runtime, so public/__forms.html carries a matching hidden form.
 */
export const WAITLIST_FORM_NAME = 'okie-teams-waitlist';

export const TEAM_SIZES = ['2–5', '6–15', '16–50', '50+'] as const;

type Status = 'idle' | 'sending' | 'done' | 'error';

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function OkieTeamWaitlist() {
  const [email, setEmail] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [botField, setBotField] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': WAITLIST_FORM_NAME,
          'bot-field': botField,
          email,
          'team-size': teamSize
        })
      });
      if (!response.ok) throw new Error(`Waitlist submit failed: ${response.status}`);
      setStatus('done');
      setEmail('');
      setTeamSize('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="okie-teams" id="teams" data-okie-section="teams">
      <div className="okie-eyebrow">OKIE FOR TEAMS</div>
      <h2 className="okie-teams-title">
        Okie for teams. <em>Join the waitlist.</em>
      </h2>
      <p className="okie-teams-text">
        Today Okie is one Mac app for one reviewer. If your team wants to see which PRs need a deep review across its
        repos, join the waitlist. We&apos;ll email you if we build it.
      </p>

      {status === 'done' ? (
        <p className="okie-teams-status" role="status">
          You&apos;re on the waitlist. Thanks.
        </p>
      ) : (
        <form
          className="okie-teams-form"
          name={WAITLIST_FORM_NAME}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value={WAITLIST_FORM_NAME} />
          <p className="okie-teams-hp" aria-hidden="true">
            <label>
              Don&apos;t fill this in: <input name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={e => setBotField(e.target.value)} />
            </label>
          </p>
          <label className="okie-teams-field">
            <span className="okie-teams-label">Work email</span>
            <input
              className="okie-teams-input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </label>
          <label className="okie-teams-field">
            <span className="okie-teams-label">Team size</span>
            <select
              className="okie-teams-input okie-teams-select"
              name="team-size"
              required
              value={teamSize}
              onChange={e => setTeamSize(e.target.value)}
            >
              <option value="" disabled>
                Pick one
              </option>
              {TEAM_SIZES.map(size => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          <button className="okie-cta okie-cta-primary okie-teams-submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="okie-teams-status" role="alert">
          That didn&apos;t go through. Please try again.
        </p>
      )}
      <p className="okie-teams-note">We only use your email to contact you about Okie for teams.</p>
    </section>
  );
}
