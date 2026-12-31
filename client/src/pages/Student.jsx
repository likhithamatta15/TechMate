import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/Auth.jsx';
import { useLoad, Status } from '../components/Load.jsx';

const options = (list) => list.map((s) => <option key={s}>{s}</option>);

export default function Student() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: s, loading, error } = useLoad(`/users/${id}`);
  const [note, setNote] = useState('');

  async function send(e) {
    e.preventDefault();
    try {
      await api('/requests', { method: 'POST', body: { to: id, ...Object.fromEntries(new FormData(e.target)) } });
      setNote('Request sent');
    } catch (err) { setNote(err.message); }
  }

  if (!s) return <Status loading={loading} error={error} />;
  return (
    <>
      <h1>{s.name}</h1>
      <p>{s.college}{s.year && `, year ${s.year}`}</p>
      <p>{s.bio}</p>
      {!user.skillsOffered.length ? <p><Link to="/profile">Add a skill you can teach</Link> to send a request.</p>
       : !s.skillsOffered.length ? <p>This student has not added any skills yet.</p>
       : <form onSubmit={send}>
          <label>You teach<select name="offeredSkill">{options(user.skillsOffered)}</select></label>
          <label>You learn<select name="wantedSkill">{options(s.skillsOffered)}</select></label>
          <label>Message<textarea name="message" maxLength={300} /></label>
          <button>Send request</button>
          <p role="status">{note}</p>
        </form>}
    </>
  );
}
