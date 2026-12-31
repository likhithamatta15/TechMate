import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoad, Status } from '../components/Load.jsx';

const Chips = ({ label, list, kind = '' }) => (
  <div className="chips">
    <span>{label}</span>
    {list.length ? list.map((s) => <span key={s} className={`chip ${kind}`}>{s}</span>) : <span>nothing yet</span>}
  </div>
);

export default function Browse() {
  const [query, setQuery] = useState('');
  const { data, loading, error } = useLoad(`/users?${query}`);

  function search(e) {
    e.preventDefault();
    const filled = [...new FormData(e.target)].filter(([, v]) => v.trim());
    setQuery(new URLSearchParams(filled).toString());
  }

  return (
    <>
      <div className="banner">
        <h1>Swap what you know</h1>
        <p>Search for a skill and meet the classmate who has it.</p>
      </div>
      <form className="row" onSubmit={search}>
        <input name="skill" placeholder="Skill, e.g. react" aria-label="Skill" />
        <input name="college" placeholder="College" aria-label="College" />
        <button>Search</button>
      </form>
      <Status loading={loading} error={error} />
      {data?.length === 0 && <p>No students found. Try a different skill or clear the filters.</p>}
      <div className="grid">
      {data?.map((s) => (
        <article key={s._id}>
          <div className="avatar" aria-hidden="true">{s.name[0].toUpperCase()}</div>
          <h2><Link to={`/students/${s._id}`}>{s.name}</Link></h2>
          <p>{s.college}</p>
          <Chips label="Teaches" list={s.skillsOffered} />
          <Chips label="Wants to learn" list={s.skillsWanted} kind="learn" />
        </article>
      ))}
      </div>
    </>
  );
}