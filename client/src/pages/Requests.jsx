import { useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../context/Auth.jsx';
import { useLoad, Status } from '../components/Load.jsx';

export default function Requests() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useLoad('/requests');
  const [problem, setProblem] = useState('');
  const [drafts, setDrafts] = useState({});

  async function act(id, method, status) {
    setProblem('');
    try { await api(`/requests/${id}`, { method, body: status && { status } }); reload(); }
    catch (err) { setProblem(err.message); }
  }

  async function addGoal(e, r) {
    e.preventDefault();
    const other = r.from?._id === user._id ? r.to : r.from;
    const draft = drafts[r._id] || { text: '', learner: user._id };
    setProblem('');
    try {
      await api(`/requests/${r._id}/goals`, { method: 'POST', body: { text: draft.text, learner: draft.learner || user._id } });
      setDrafts((d) => ({ ...d, [r._id]: { text: '', learner: draft.learner || user._id } }));
      reload();
    } catch (err) { setProblem(err.message); }
  }

  async function tickGoal(reqId, goalId) {
    setProblem('');
    try { await api(`/requests/${reqId}/goals/${goalId}`, { method: 'PATCH' }); reload(); }
    catch (err) { setProblem(err.message); }
  }

  return (
    <>
      <h1>Requests</h1>
      <Status loading={loading} error={error || problem} />
      {data?.length === 0 && <p>No requests yet. Browse students to send one.</p>}
      {data?.map((r) => {
        const sent = r.from?._id === user._id;
        const other = sent ? r.to : r.from;
        const goals = r.goals || [];
        const doneCount = goals.filter((g) => g.done).length;
        const draft = drafts[r._id] || { text: '', learner: user._id };
        const showPlan = r.status === 'accepted' || r.status === 'completed';

        return (
          <article key={r._id}>
            <h2>{sent ? 'To' : 'From'} {other?.name}</h2>
            <p>{sent ? 'You teach' : 'They teach'} {r.offeredSkill}, {sent ? 'you learn' : 'you teach'} {r.wantedSkill}</p>
            <p>{r.message}</p>
            <p>Status: {r.status}</p>
            {other?.email && <p>Contact: <a href={`mailto:${other.email}`}>{other.email}</a></p>}
            {r.status === 'pending' && (sent
              ? <button onClick={() => act(r._id, 'DELETE')}>Cancel request</button>
              : <div className="row">
                  <button onClick={() => act(r._id, 'PATCH', 'accepted')}>Accept</button>
                  <button className="plain" onClick={() => act(r._id, 'PATCH', 'rejected')}>Reject</button>
                </div>)}
            {showPlan && (
              <section style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                <strong>Swap plan</strong>
                {goals.length > 0 && <p>{doneCount} of {goals.length} done</p>}
                {goals.map((g) => {
                  const learnerName = g.learner === user._id ? 'You' : other?.name;
                  const canTick = r.status === 'accepted' && !g.done && g.learner !== user._id;
                  return (
                    <div key={g._id} className="row" style={{ alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ textDecoration: g.done ? 'line-through' : 'none' }}>
                        {g.done ? '✓ ' : ''}{learnerName} learning: {g.text}
                      </span>
                      {canTick && <button className="plain" onClick={() => tickGoal(r._id, g._id)}>Mark done</button>}
                    </div>
                  );
                })}
                {r.status === 'accepted' && goals.length < 3 && (
                  <form className="row" onSubmit={(e) => addGoal(e, r)} style={{ marginTop: 8, marginBottom: 0 }}>
                    <input
                      placeholder="e.g. Build one React component"
                      value={draft.text}
                      onChange={(e) => setDrafts((d) => ({ ...d, [r._id]: { ...draft, text: e.target.value } }))}
                      required
                    />
                    <select
                      value={draft.learner}
                      onChange={(e) => setDrafts((d) => ({ ...d, [r._id]: { ...draft, learner: e.target.value } }))}
                      style={{ width: 'auto', marginTop: 0 }}
                    >
                      <option value={user._id}>{user.name} (learning)</option>
                      <option value={other?._id}>{other?.name} (learning)</option>
                    </select>
                    <button type="submit">Add goal</button>
                  </form>
                )}
              </section>
            )}
          </article>
        );
      })}
    </>
  );
}
