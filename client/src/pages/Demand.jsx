import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useLoad, Status } from '../components/Load.jsx';

export default function Demand() {
  const { user } = useAuth();
  const { data, loading, error } = useLoad('/users/demand');
  const [open, setOpen] = useState(null);

  return (
    <>
      <h1>Campus demand</h1>
      <p>Skills wanted at {user?.college}, sorted by biggest shortage.</p>
      <Status loading={loading} error={error} />
      {data?.length === 0 && <p>No wanted skills listed at your college yet.</p>}
      {data?.map((item) => {
        const isOpen = open === item.skill;
        return (
          <article key={item.skill} onClick={() => setOpen(isOpen ? null : item.skill)} style={{ cursor: 'pointer' }}>
            <p style={{ margin: 0, fontWeight: 600 }}>
              {item.skill}: {item.wantCount} want to learn, {item.teachCount} can teach
            </p>
            {isOpen && (
              <div className="chips" style={{ marginTop: 10 }} onClick={(e) => e.stopPropagation()}>
                {item.teachers.length === 0
                  ? <span>No one teaches this yet.</span>
                  : item.teachers.map((t) => (
                    <Link key={t._id} to={`/students/${t._id}`} className="chip" style={{ textDecoration: 'none', color: 'inherit' }}>
                      {t.name} (Year {t.year})
                    </Link>
                  ))}
              </div>
            )}
          </article>
        );
      })}
    </>
  );
}
