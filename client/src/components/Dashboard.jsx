import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { EMPTY_APPLICATION, STATUSES } from '../constants';
import ApplicationForm from './ApplicationForm';

function formatDate(date) { return new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }); }

function ApplicationList({ applications, onEdit, onSelect }) {
  if (!applications.length) return <div className="empty">No applications here yet. Add your first opportunity to begin.</div>;
  return applications.map((application) => <article className="row" key={application._id} onClick={() => onSelect(application)}><div><h3>{application.company}</h3><p>{application.role} · {application.location || 'Remote / not specified'}</p></div><span className={`badge ${application.status.toLowerCase()}`}>{application.status}</span><time>{formatDate(application.appliedDate)}</time><button className="icon" onClick={(event) => { event.stopPropagation(); onEdit(application); }}>Edit</button></article>);
}

function DetailPanel({ application, onClose, onAddNote, onDelete }) {
  const [note, setNote] = useState('');
  const submitNote = async () => { if (!note.trim()) return; await onAddNote(note); setNote(''); };
  return <aside className="detail"><div className="detail-top"><div><p className="eyebrow">{application.status}</p><h2>{application.company}</h2><p>{application.role}</p></div><button className="icon" onClick={onClose}>×</button></div>{application.jobUrl && <a href={application.jobUrl} target="_blank" rel="noreferrer">Open job posting ↗</a>}<dl>{application.salary && <><dt>Salary</dt><dd>{application.salary}</dd></>}{application.contact && <><dt>Contact</dt><dd>{application.contact}</dd></>}{Object.entries(application.customFields || {}).map(([key, value]) => <><dt key={`${key}-label`}>{key}</dt><dd key={`${key}-value`}>{value}</dd></>)}</dl><h3>Notes</h3><div className="notes">{application.notes?.map((item) => <p key={item._id}>{item.body}<small>{formatDate(item.createdAt)}</small></p>)}</div><div className="note-input"><textarea placeholder="Add a note…" value={note} onChange={(event) => setNote(event.target.value)} /><button onClick={submitNote}>Add note</button></div><button className="danger" onClick={() => onDelete(application._id)}>Delete application</button></aside>;
}

export default function Dashboard({ session, onLogout }) {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const request = (path, options = {}) => api(path, { token: session.token, ...options });
  const loadApplications = async () => { try { setApplications(await request('/applications')); } catch (requestError) { setError(requestError.message); } };
  useEffect(() => { loadApplications(); }, []);
  const visibleApplications = filter === 'All' ? applications : applications.filter((application) => application.status === filter);
  const stats = useMemo(() => STATUSES.map((status) => [status, applications.filter((application) => application.status === status).length]), [applications]);
  const closeForm = () => { setShowForm(false); setEditing(null); };
  const saveApplication = async (form) => { try { const result = editing ? await request(`/applications/${editing._id}`, { method: 'PATCH', body: JSON.stringify(form) }) : await request('/applications', { method: 'POST', body: JSON.stringify(form) }); setApplications(editing ? applications.map((item) => item._id === result._id ? result : item) : [result, ...applications]); closeForm(); } catch (requestError) { setError(requestError.message); } };
  const addNote = async (body) => { try { const result = await request(`/applications/${selected._id}/notes`, { method: 'POST', body: JSON.stringify({ body }) }); setApplications(applications.map((item) => item._id === result._id ? result : item)); setSelected(result); } catch (requestError) { setError(requestError.message); } };
  const deleteApplication = async (id) => { if (!window.confirm('Delete this application?')) return; try { await request(`/applications/${id}`, { method: 'DELETE' }); setApplications(applications.filter((item) => item._id !== id)); setSelected(null); } catch (requestError) { setError(requestError.message); } };
  return <div className="shell"><header><div><p className="eyebrow">JOB APPLICATION TRACKER</p><h1>Good to see you, {session.user.name.split(' ')[0]}.</h1></div><button className="secondary" onClick={onLogout}>Sign out</button></header><div className="stats">{stats.map(([status, count]) => <button className={filter === status ? 'active' : ''} onClick={() => setFilter(filter === status ? 'All' : status)} key={status}><strong>{count}</strong><span>{status}</span></button>)}</div><div className="toolbar"><h2>Applications <small>{visibleApplications.length} total</small></h2><button onClick={() => { setEditing(null); setShowForm(true); }}>+ Add application</button></div>{error && <p className="error">{error}</p>}{showForm && <section className="modal"><div className="panel wide"><h2>{editing ? 'Edit application' : 'New application'}</h2><ApplicationForm initialApplication={editing || EMPTY_APPLICATION} onSave={saveApplication} onCancel={closeForm} /></div></section>}<main className="content"><section className="table"><ApplicationList applications={visibleApplications} onSelect={setSelected} onEdit={(application) => { setEditing(application); setShowForm(true); }} /></section>{selected && <DetailPanel application={selected} onClose={() => setSelected(null)} onAddNote={addNote} onDelete={deleteApplication} />}</main></div>;
}
