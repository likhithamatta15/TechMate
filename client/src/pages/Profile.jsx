import { useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../context/Auth.jsx';

const split = (s) => s.split(',').map((x) => x.trim()).filter(Boolean);

export default function Profile() {
  const { user, setUser } = useAuth();
  const [note, setNote] = useState('');

  async function save(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    try {
      setUser(await api('/users/me', { method: 'PUT',
        body: { ...f, skillsOffered: split(f.skillsOffered), skillsWanted: split(f.skillsWanted) } }));
      setNote('Profile saved');
    } catch (err) { setNote(err.message); }
  }

  return (
    <form onSubmit={save}>
      <h1>My profile</h1>
      <label>Name<input name="name" defaultValue={user.name} required /></label>
      <label>College<input name="college" defaultValue={user.college} required /></label>
      <label>Year<input name="year" type="number" min="1" max="5" defaultValue={user.year || 1} required /></label>
      <label>Bio<textarea name="bio" maxLength={300} defaultValue={user.bio} /></label>
      <label>Skills you teach (comma separated)<input name="skillsOffered" defaultValue={user.skillsOffered.join(', ')} /></label>
      <label>Skills you want to learn<input name="skillsWanted" defaultValue={user.skillsWanted.join(', ')} /></label>
      <button>Save profile</button>
      <p role="status">{note}</p>
    </form>
  );
}
