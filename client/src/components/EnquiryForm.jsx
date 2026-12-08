import { useState } from 'react';
import { ArrowRight, GraduationCap, Mail, Phone, Send, ShieldCheck, User } from 'lucide-react';
import { post } from '../api.js';

export default function EnquiryForm({ courses = [] }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', course: '' });
  const [msg, setMsg] = useState(null), [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    try { const r = await post('/enquiries', f); setMsg({ ok: true, t: r.message }); setF({ name: '', email: '', phone: '', course: '' }); }
    catch (x) { setMsg({ ok: false, t: x.message }); } finally { setBusy(false); }
  };
  return (
    <div className="enq" id="enquiry">
      <div className="enq-h"><Mail size={46} /><div><h3>Course Enquiry Form</h3><p>Get personalized guidance on the best Project Management courses!</p></div></div>
      <form className="enq-b" onSubmit={submit}>
        <label><User size={18} />Your Name *<input value={f.name} onChange={set('name')} placeholder="Enter your name" required /></label>
        <label><Mail size={18} />Your Email *<input type="email" value={f.email} onChange={set('email')} placeholder="Enter your email" required /></label>
        <label><Phone size={18} />Your Phone Number *<input value={f.phone} onChange={set('phone')} placeholder="Enter your phone number" required /></label>
        <label><GraduationCap size={18} />Interested Course *
          <select value={f.course} onChange={set('course')} required><option value="">Select a course</option>{courses.map((c) => <option key={c}>{c}</option>)}</select></label>
        <button className="btn lg full" disabled={busy}><Send size={18} />{busy ? 'Sending...' : 'Submit Enquiry'} <ArrowRight size={18} /></button>
        {msg && <p className={msg.ok ? 'ok' : 'bad'}>{msg.t}</p>}
        <p className="safe"><ShieldCheck size={16} color="#16a34a" /> Your information is safe with us</p>
      </form>
    </div>
  );
}
