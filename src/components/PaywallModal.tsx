import { X, Zap } from 'lucide-react';

interface PaywallModalProps {
  onClose: () => void;
}

export default function PaywallModal({ onClose }: PaywallModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md mx-4 p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center gap-5">
          <div className="p-3.5 rounded-full bg-sky-900/40 border border-sky-800">
            <Zap size={24} className="text-sky-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">Unlock Full Access</h2>
            <p className="text-slate-400 text-sm mt-2 leading-relaxed">
              Export reports, track history, and get unlimited uploads with a Pro account.
            </p>
          </div>

          <div className="w-full bg-slate-800 rounded-xl p-5 border border-slate-700">
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl font-bold text-white">$9</span>
              <span className="text-slate-400 text-sm">/month</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-400 text-left">
              {[
                'Unlimited CSV uploads',
                'Download full reports as CSV',
                'Price history tracking',
                'Email alerts for price changes',
              ].map(f => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-emerald-400">&#10003;</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <a
            href="https://stripe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-sky-500 hover:bg-sky-400 text-white font-semibold py-3 rounded-xl transition-colors text-center"
          >
            Get Full Access &mdash; $9/month
          </a>

          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-400 text-sm transition-colors"
          >
            I&apos;ll do it later
          </button>
        </div>
      </div>
    </div>
  );
}
