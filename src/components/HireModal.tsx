import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Terminal, User, Mail, Building2, MessageSquare, Briefcase } from 'lucide-react';

const RECIPIENT = "purushothamanspanimalar@gmail.com";

interface Field {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  multiline?: boolean;
  icon: React.ReactNode;
  required?: boolean;
}

const FIELDS: Field[] = [
  { id: 'name',     label: 'YOUR NAME',         placeholder: 'John Doe',                       icon: <User size={14} />,         required: true  },
  { id: 'email',    label: 'YOUR EMAIL',         placeholder: 'you@company.com',                icon: <Mail size={14} />,         required: true, type: 'email' },
  { id: 'company',  label: 'COMPANY / ORG',      placeholder: 'Acme Corp (optional)',           icon: <Building2 size={14} />                     },
  { id: 'role',     label: 'ROLE / OPPORTUNITY', placeholder: 'SOC Analyst, Intern, VAPT ...',  icon: <Briefcase size={14} />,    required: true  },
  { id: 'message',  label: 'MESSAGE',            placeholder: 'Tell me about the opportunity...', icon: <MessageSquare size={14} />, multiline: true, required: true },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function HireModal({ open, onClose }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  // close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // reset when re-opened
  useEffect(() => {
    if (open) { setValues({}); setErrors({}); setSent(false); }
  }, [open]);

  const set = (id: string, val: string) => {
    setValues(v => ({ ...v, [id]: val }));
    setErrors(e => ({ ...e, [id]: '' }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    FIELDS.filter(f => f.required).forEach(f => {
      if (!values[f.id]?.trim()) errs[f.id] = 'Required';
    });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errs.email = 'Invalid email address';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const { name, email, company, role, message } = values;
    const subject = encodeURIComponent(`Hiring Inquiry from ${name}${company ? ` — ${company}` : ''}`);
    const body = encodeURIComponent(
      `Hi Purushothaman,\n\n` +
      `I came across your cybersecurity portfolio and would like to connect.\n\n` +
      `--- INQUIRY DETAILS ---\n` +
      `Name    : ${name}\n` +
      `Email   : ${email}\n` +
      `Company : ${company || 'N/A'}\n` +
      `Role    : ${role}\n\n` +
      `Message :\n${message}\n\n` +
      `---\nSent via portfolio contact form.`
    );

    window.location.href = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-lg bg-black border border-primary/40 shadow-[0_0_60px_rgba(0,255,65,0.15)] rounded-sm overflow-hidden">

              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-primary/20 bg-primary/5">
                <div className="flex items-center gap-3">
                  <Terminal size={16} className="text-primary" />
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">root@purushothaman:~$</p>
                    <p className="font-mono text-sm font-bold text-primary">INITIATE_HIRING_REQUEST</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
                  <X size={18} />
                </button>
              </div>

              {!sent ? (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="px-5 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
                    {FIELDS.map(field => (
                      <div key={field.id}>
                        <label className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground mb-1.5">
                          <span className="text-primary">{field.icon}</span>
                          {field.label}
                          {field.required && <span className="text-destructive ml-0.5">*</span>}
                        </label>

                        {field.multiline ? (
                          <textarea
                            rows={4}
                            value={values[field.id] ?? ''}
                            onChange={e => set(field.id, e.target.value)}
                            placeholder={field.placeholder}
                            className={`w-full bg-black/60 border rounded-sm px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground/40 resize-none focus:outline-none focus:border-primary transition-colors ${
                              errors[field.id] ? 'border-destructive/60' : 'border-primary/20 hover:border-primary/40'
                            }`}
                          />
                        ) : (
                          <input
                            type={field.type ?? 'text'}
                            value={values[field.id] ?? ''}
                            onChange={e => set(field.id, e.target.value)}
                            placeholder={field.placeholder}
                            className={`w-full bg-black/60 border rounded-sm px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary transition-colors ${
                              errors[field.id] ? 'border-destructive/60' : 'border-primary/20 hover:border-primary/40'
                            }`}
                          />
                        )}

                        {errors[field.id] && (
                          <p className="font-mono text-xs text-destructive mt-1">
                            {'>'} {errors[field.id]}
                          </p>
                        )}
                      </div>
                    ))}

                    <p className="font-mono text-xs text-muted-foreground/60 border-t border-primary/10 pt-3">
                      Submitting will open your email client pre-filled with these details.
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-primary/20 bg-black/40">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 font-mono text-xs text-muted-foreground border border-muted-foreground/20 hover:border-muted-foreground/40 hover:text-foreground transition-colors rounded-sm"
                    >
                      CANCEL
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-6 py-2 bg-primary text-black font-mono text-xs font-bold hover:bg-primary/90 transition-all shadow-[0_0_16px_rgba(0,255,65,0.3)] hover:shadow-[0_0_28px_rgba(0,255,65,0.5)] rounded-sm"
                    >
                      <Send size={13} />
                      SEND INQUIRY
                    </button>
                  </div>
                </form>
              ) : (
                /* Success state */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-5 py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full border border-primary bg-primary/10 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(0,255,65,0.3)]">
                    <Send className="w-7 h-7 text-primary" />
                  </div>
                  <p className="font-mono text-primary font-bold text-lg">EMAIL CLIENT OPENED</p>
                  <p className="font-mono text-sm text-muted-foreground max-w-xs mx-auto">
                    Your details have been pre-filled. Complete sending from your email client.
                  </p>
                  <p className="font-mono text-xs text-muted-foreground/60">
                    Sending to: <span className="text-primary">purushothamanspanimalar@gmail.com</span>
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-4 px-6 py-2 border border-primary/40 text-primary font-mono text-xs hover:bg-primary/10 transition-colors rounded-sm"
                  >
                    CLOSE
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
