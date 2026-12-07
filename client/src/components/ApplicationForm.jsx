import React, { useState } from 'react';
import { EMPTY_APPLICATION, STATUSES } from '../constants';

function Field({ label, required, ...inputProps }) { return <label>{label}<input required={required} {...inputProps} /></label>; }

export default function ApplicationForm({ initialApplication, onSave, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY_APPLICATION, ...initialApplication, appliedDate: initialApplication.appliedDate?.slice(0, 10) || EMPTY_APPLICATION.appliedDate });
  const [customKey, setCustomKey] = useState('');
  const [customValue, setCustomValue] = useState('');
  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const addCustomField = () => { if (!customKey.trim()) return; setForm({ ...form, customFields: { ...form.customFields, [customKey]: customValue } }); setCustomKey(''); setCustomValue(''); };
  const removeCustomField = (key) => { const customFields = { ...form.customFields }; delete customFields[key]; setForm({ ...form, customFields }); };
  return <form className="app-form" onSubmit={(event) => { event.preventDefault(); onSave(form); }}><div className="form-grid"><Field label="Company" name="company" value={form.company} onChange={updateField} required /><Field label="Role" name="role" value={form.role} onChange={updateField} required /><Field label="Location" name="location" value={form.location} onChange={updateField} /><label>Status<select name="status" value={form.status} onChange={updateField}>{STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label><Field label="Applied date" name="appliedDate" type="date" value={form.appliedDate} onChange={updateField} /><Field label="Salary" name="salary" placeholder="e.g. ₹15–20 LPA" value={form.salary} onChange={updateField} /><Field label="Contact" name="contact" placeholder="Recruiter name or email" value={form.contact} onChange={updateField} /><Field label="Job link" name="jobUrl" type="url" value={form.jobUrl} onChange={updateField} /></div><section className="custom"><span>Custom fields</span>{Object.entries(form.customFields).map(([key, value]) => <span className="tag" key={key}>{key}: {value}<b onClick={() => removeCustomField(key)}>×</b></span>)}<div><input placeholder="Field name" value={customKey} onChange={(event) => setCustomKey(event.target.value)} /><input placeholder="Value" value={customValue} onChange={(event) => setCustomValue(event.target.value)} /><button type="button" className="secondary" onClick={addCustomField}>Add</button></div></section><footer><button type="button" className="secondary" onClick={onCancel}>Cancel</button><button>Save application</button></footer></form>;
}
