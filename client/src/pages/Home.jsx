import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, BarChart3, Briefcase, Clock, Coins, Settings, Target, User } from 'lucide-react';
import { useGet, useSEO } from '../api.js';
import { LINKS } from '../config.js';
import EnquiryForm from '../components/EnquiryForm.jsx';

const IC = { coins: Coins, clock: Clock, target: Target, briefcase: Briefcase, user: User, gear: Settings, chart: BarChart3 };
const Icon = ({ n, s = 22 }) => { const C = IC[n] || Target; return <C size={s} />; };

export default function Home() {
  const { d: g, err } = useGet('/guide');
  const { d: blogs } = useGet('/blogs');
  useSEO('Project Management Certificate vs Degree – Career Guide', 'Project Management Certificate vs Degree: key differences, career opportunities, salary insights and the best Uncodemy courses.');
  if (err) return <div className="wrap msgbox">{err}</div>;
  if (!g) return <div className="wrap msgbox">Loading...</div>;
  return (
    <>
      <section className="hero"><div className="wrap hero-in">
        <div>
          <div className="crumb"><Link to="/">Home</Link> &gt; <Link to="/blogs">Blogs</Link> &gt; Project Management</div>
          <h1>{g.hero.title} – <span>{g.hero.accent}</span></h1>
          <p>{g.hero.text}</p>
          <div className="hbtns">
            <Link to="/#courses" className="btn lg">Explore Courses <ArrowRight size={18} /></Link>
            <Link to="/blog/project-management-certificate-vs-degree" className="btn out lg">Read Full Blog <ArrowDown size={18} /></Link>
          </div>
        </div>
        <div className="art">
          <div className="bub b1"><span>🎓</span><b>Project Management Certificate?</b></div>
          <div className="face">🤔</div><span className="q">?</span>
          <div className="bub b2"><span>📜</span><b>Project Management Degree?</b></div>
        </div>
      </div></section>

      <div className="wrap grid">
        <div>
          <h2 className="sec">Introduction</h2><p>{g.intro}</p>
          <h2 className="sec">Certificate vs Degree Comparison</h2>
          <div className="tw"><table className="cmp">
            <thead><tr><th>Basis</th><th>Certificate</th><th>Degree</th></tr></thead>
            <tbody>{g.comparison.map((r) => (
              <tr key={r.basis}><td><b><span className="ci"><Icon n={r.icon} s={20} /></span>{r.basis}</b></td><td>{r.cert}</td><td>{r.degree}</td></tr>))}</tbody>
          </table></div>
          <h2 className="sec">Career Opportunities</h2>
          <p>A qualification in Project Management can open doors to exciting roles:</p>
          <div className="cards3">{g.careers.map((c) => (
            <div className="rc" key={c.title}><span className="ci big"><Icon n={c.icon} s={30} /></span><div><b>{c.title}</b><p>{c.text}</p></div></div>))}</div>
        </div>
        <aside><EnquiryForm courses={g.enquiryCourses} /></aside>
      </div>

      <section className="wrap"><div className="salary">
        <span className="bag">💰</span>
        <div><h2>Salary Guide</h2><p>{g.salary.text}</p>
          <p className="sal">{g.salary.items.map(([r, v], i) => <span key={r}><b>{r}: {v}</b>{i < g.salary.items.length - 1 && <em> | </em>}</span>)}</p></div>
        <div className="bars"><i /><i /><i /><i /></div>
      </div></section>

      <section className="wrap" id="courses">
        <h2 className="sec">Best Courses from Uncodemy</h2>
        <p>Explore top Project Management courses at <a className="ul" href={LINKS.home} target="_blank" rel="noreferrer">Uncodemy</a> to enhance your career prospects.</p>
        <div className="cards2">{g.courses.map((c) => (
          <div className="course" key={c.name}>
            <div><span className={'tag ' + c.tone}>{c.badge}</span><h3>{c.name}</h3><p>{c.desc}</p>
              <a className="btn sm" href={LINKS[c.link] || LINKS.home} target="_blank" rel="noreferrer">Know More <ArrowRight size={14} /></a></div>
            <div className={'logo-' + c.link}>{c.logo}</div>
          </div>))}</div>
      </section>

      <section className="wrap related">
        <div className="rel-h"><h2 className="sec">Related Blogs</h2><Link to="/blogs" className="va">View All Blogs <ArrowRight size={14} /></Link></div>
        <div className="cards4">{(blogs || []).slice(0, 4).map((b) => (
          <Link to={'/blog/' + b.slug} className="bc" key={b.slug}><div className={'thumb t' + b.order}>{b.emoji}</div><b>{b.title}</b></Link>))}</div>
      </section>
    </>
  );
}
