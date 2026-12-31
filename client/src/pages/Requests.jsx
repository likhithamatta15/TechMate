import { useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../context/Auth.jsx';
import { useLoad, Status } from '../components/Load.jsx';

export default function Requests() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useLoad('/requests');
  const [problem, setProblem] = useState('');

  async function act(id, method, status) {
    setProblem('');
    try { await api(`/requests/${id}`, { method, body: status && { status } }); reload(); }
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
          </article>
        );
      })}
    </>
  );
}
