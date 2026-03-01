'use client';

import { TimelineNode } from '@/types/portfolio';

interface HUDProps {
    activeNode: TimelineNode | null;
    totalNodes: number;
    activeIndex: number | null;
    onReset: () => void;
}

export default function HUD({ activeNode, totalNodes, activeIndex, onReset }: HUDProps) {
    return (
        <>
            {/* Top-left branding */}
            <div className="hud-brand">
                <div className="hud-logo">
                    <span className="hud-logo-icon">✦</span>
                    <span className="hud-logo-text">Portfolio Engine</span>
                </div>
                <p className="hud-subtitle">Interactive 3D Timeline</p>
            </div>

            {/* Top-right node counter */}
            <div className="hud-counter">
                <span className="hud-counter-label">Nodes explored</span>
                <span className="hud-counter-value">
                    {activeIndex !== null ? activeIndex + 1 : '—'} / {totalNodes}
                </span>
            </div>

            {/* Bottom-left controls hint */}
            <div className="hud-controls">
                <div className="hud-control-row">
                    <kbd className="hud-key">Drag</kbd>
                    <span>Orbit camera</span>
                </div>
                <div className="hud-control-row">
                    <kbd className="hud-key">Scroll</kbd>
                    <span>Zoom in / out</span>
                </div>
                <div className="hud-control-row">
                    <kbd className="hud-key">Click node</kbd>
                    <span>Fly to node</span>
                </div>
                <div className="hud-control-row">
                    <kbd className="hud-key">Click bg</kbd>
                    <span>Reset view</span>
                </div>
            </div>

            {/* Active node detail panel — slides in from right */}
            <div className={`hud-detail-panel ${activeNode ? 'hud-detail-visible' : ''}`}>
                {activeNode && (
                    <>
                        <div className="hud-detail-type">
                            {activeNode.type === 'experience' ? '◆ Experience' : '▣ Project'}
                        </div>
                        <h2 className="hud-detail-title">{activeNode.title}</h2>
                        <p className="hud-detail-org">@ {activeNode.organization}</p>
                        <p className="hud-detail-desc">{activeNode.description}</p>
                        <div className="hud-detail-tags">
                            {activeNode.tags.map((tag) => (
                                <span key={tag} className="hud-detail-tag">{tag}</span>
                            ))}
                        </div>
                        <div className="hud-detail-coords">
                            <span className="hud-coords-label">Coordinates</span>
                            <code className="hud-coords-value">
                                [{activeNode.coordinates.join(', ')}]
                            </code>
                        </div>
                        <button
                            id="hud-reset-btn"
                            className="hud-reset-btn"
                            onClick={onReset}
                        >
                            ← Return to Overview
                        </button>
                    </>
                )}
            </div>
        </>
    );
}
