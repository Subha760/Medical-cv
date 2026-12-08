import { useState } from "react";
import { exportBackup, restoreBackup } from "../storage/backup";
import { encryptBackup, decryptBackup } from "../storage/encryptedBackup";
import { downloadFile } from "../utils/download";

export default function EncryptedBackupPanel() {
  const [password,setPassword] = useState(""), [confirm,setConfirm] = useState("");
  const [busy,setBusy] = useState(false), [error,setError] = useState(""), [message,setMessage] = useState("");
  async function run(fn: () => Promise<void>) {
    if (busy) return;
    setBusy(true); setError(""); setMessage("");
    try { await fn(); } catch (e) { setError(e instanceof Error ? e.message : "Backup failed."); }
    finally { setBusy(false); setPassword(""); setConfirm(""); }
  }
  return <section className="tool-card vault-panel">
    <span className="section__kicker">PRIVATE BY DESIGN</span>
    <h2>Encrypted backup vault</h2>
    <p>Protect your editable CVs and workspace with a passphrase. Save the encrypted file locally or to your own cloud drive. MedCV does not upload or synchronize it. A lost passphrase cannot be recovered.</p>
    {error && <p role="alert" className="workspace-error">{error}</p>}
    {message && <p role="status">{message}</p>}
    <div className="tool-form">
      <label>Backup passphrase<input type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} minLength={12} maxLength={512} disabled={busy}/></label>
      <label>Confirm for new backup<input type="password" autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} maxLength={512} disabled={busy}/></label>
    </div>
    <button className="btn btn-primary" disabled={busy || password.length < 12 || password !== confirm} onClick={()=>void run(async()=>{
      const data = await encryptBackup(exportBackup(),password);
      await downloadFile(new Blob([data],{type:"application/json"}),"MedCV-encrypted-backup.json");
      setMessage("Encrypted backup prepared. Keep your passphrase separately.");
    })}>Download encrypted backup</button>
    <label className="vault-file">Restore encrypted backup (enter passphrase first)
      <input type="file" accept=".json,application/json" disabled={busy || !password} onChange={e=>{
        const file=e.target.files?.[0]; e.target.value=""; if (!file) return;
        void run(async()=>{
          if(file.size>30*1024*1024) throw new Error("Backup exceeds the 30 MB file limit.");
          const plain=await decryptBackup(await file.text(),password);
          if (!window.confirm("Replace current records with this unlocked backup?")) return;
          restoreBackup(plain);
          window.dispatchEvent(new Event("medico:data-restored"));
          setMessage("Encrypted backup restored.");
        });
      }}/>
    </label>
    {busy && <p role="status">Processing backup…</p>}
  </section>;
}
