import { ArrowUpRight, Compass, Cpu, FileCheck2, HelpCircle, Layers, Sparkles, Lock, Unlock } from 'lucide-react';
import { toolkitTools } from '../data/toolkit';
import { useAuth } from '../context/AuthContext';
import './ToolkitGrid.css';

const TOOL_ICONS = {
  'career-compass': Compass,
  'product-playground': Layers,
  'ats-check': FileCheck2,
  'ai-playground': Cpu,
  'skill-quiz': HelpCircle,
  'brand-builder': Sparkles,
};

/**
 * Shared FREAK Toolkit 6-Tool Grid (Sections 4.6 and 6.2).
 * Publicly viewable; clicking "Explore Tool" triggers the free sign-up/login gate if logged out.
 */
export function ToolkitGrid({ showPurpose = false }) {
  const { user, launchTool } = useAuth();

  return (
    <div className="toolkit-grid" data-stagger-group>
      {toolkitTools.map((tool, idx) => {
        const Icon = TOOL_ICONS[tool.id] || Sparkles;
        return (
          <article
            key={tool.id}
            className={`toolkit-tile ${tool.featured ? 'toolkit-tile--featured' : ''}`}
            data-stagger-item
          >
            <div className="toolkit-tile__head">
              <div className="toolkit-tile__icon" aria-hidden="true">
                <Icon size={22} />
              </div>
              <span className="toolkit-tile__num">0{idx + 1}</span>
            </div>

            <div className="toolkit-tile__meta">
              <span className="toolkit-tile__tag">{tool.tag}</span>
              <span className="toolkit-tile__free">FREE</span>
            </div>

            <h3 className="toolkit-tile__title">{tool.name}</h3>
            <p className="toolkit-tile__desc">{tool.description}</p>
            {showPurpose && <p className="toolkit-tile__purpose">{tool.purpose}</p>}

            <div className="toolkit-tile__footer">
              <span className="toolkit-tile__status">
                {user ? (
                  <>
                    <Unlock size={13} aria-hidden="true" /> Unlocked for {user.fullName.split(' ')[0]}
                  </>
                ) : (
                  <>
                    <Lock size={13} aria-hidden="true" /> Free • Sign up to use
                  </>
                )}
              </span>

              <button
                type="button"
                className={`btn btn--sm ${tool.featured ? 'btn--cream' : 'btn--primary'}`}
                onClick={() => launchTool(tool.id)}
              >
                Explore Tool <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
