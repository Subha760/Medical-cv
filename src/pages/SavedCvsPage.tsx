import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { cvStorage } from "../storage/cvStorage";
import { type CvDocument, PROFESSION_LABELS } from "../types/cv";

const title = (doc: CvDocument) => doc.label || doc.personalInfo.fullName || "Untitled CV";
export default function SavedCvsPage() {
  const navigate=useNavigate();
  const [docs,setDocs]=useState<CvDocument[]>([]), [query,setQuery]=useState(""), [sort,setSort]=useState("recent"), [message,setMessage]=useState("");
  useEffect(()=>{setDocs(cvStorage.listSaved());},[]);
  function change(fn:()=>void) { try {fn();setDocs(cvStorage.listSaved());}catch{setMessage("Could not save changes. Check available device storage.");} }
  const visible=docs.filter(d=>(title(d)+" "+d.personalInfo.professionalTitle+" "+PROFESSION_LABELS[d.profession]).toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>sort==="name"?title(a).localeCompare(title(b)):sort==="oldest"?a.updatedAt-b.updatedAt:b.updatedAt-a.updatedAt);
  return <><NavBar/><main className="container saved-studio">
    <header className="saved-studio-heading"><div><span className="section__kicker">YOUR DOCUMENT LIBRARY</span><h1>My Saved CVs</h1><p>Build, refine and organize your professional documents.</p></div><button className="btn btn-primary" onClick={()=>navigate("/new")}>Create new CV</button></header>
    {message && <p role="status">{message}</p>}
    {docs.length===0?<p>No saved CVs yet. <button className="btn btn-primary" onClick={()=>navigate("/new")}>Create one</button></p>:<>
    <div className="saved-studio-toolbar"><label>Search CVs<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name or profession"/></label><label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="recent">Recently updated</option><option value="oldest">Oldest first</option><option value="name">Name A–Z</option></select></label><span role="status">{visible.length} of {docs.length} CVs</span></div>
    <div className="saved-studio-grid">{visible.map(doc=><article key={doc.id} className="card saved-document"><div className="saved-document-symbol" aria-hidden="true"><svg width="32" height="40" viewBox="0 0 32 40" fill="none"><rect x="3" y="2" width="26" height="36" rx="4" stroke="currentColor" strokeWidth="2"/><path d="M9 12h14M9 19h14M9 26h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></div><div><h2>{title(doc)}</h2><p>{doc.personalInfo.professionalTitle || PROFESSION_LABELS[doc.profession]}</p><span className="mono-label">Updated {new Date(doc.updatedAt).toLocaleDateString()}</span></div><div className="saved-document-actions"><button className="btn btn-primary" onClick={()=>navigate(`/editor/${doc.id}`)}>Edit</button><button className="btn btn-secondary" onClick={()=>navigate(`/preview/${doc.id}`)}>Preview</button><button className="btn btn-secondary" onClick={()=>change(()=>{cvStorage.duplicate(doc.id,title(doc)+" copy");setMessage("CV duplicated.");})}>Duplicate</button><button className="btn btn-ghost" onClick={()=>{if(window.confirm("Delete this saved CV?"))change(()=>cvStorage.remove(doc.id));}}>Delete</button></div></article>)}</div>
    {!visible.length && <p>No CVs match your search.</p>}</>}
  </main></>;
}
