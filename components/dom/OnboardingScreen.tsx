'use client';

import { useState, CSSProperties } from 'react';
import { TimelineNode, NodeType } from '@/types/portfolio';

interface OnboardingScreenProps {
    onLaunch: (nodes: TimelineNode[]) => void;
}

interface DraftNode {
    id: string;
    type: NodeType;
    title: string;
    organization: string;
    description: string;
    tags: string;
}

function makeDraft(index: number): DraftNode {
    return {
        id: `node-${Date.now()}-${index}`,
        type: 'project',
        title: '',
        organization: '',
        description: '',
        tags: '',
    };
}

// Experiences: lower lane, spread left→right along Z
function assignExpCoordinates(index: number, total: number): [number, number, number] {
    const t = total <= 1 ? 0.5 : index / (total - 1);
    const x = (t - 0.5) * 18;
    const y = -1.5 + Math.sin(t * Math.PI) * 0.8;
    const z = -4 - t * 18;
    return [parseFloat(x.toFixed(2)), parseFloat(y.toFixed(2)), parseFloat(z.toFixed(2))];
}

// Projects: upper lane, spread left→right along Z
function assignProjCoordinates(index: number, total: number): [number, number, number] {
    const t = total <= 1 ? 0.5 : index / (total - 1);
    const x = (t - 0.5) * 18;
    const y = 2.5 + Math.sin(t * Math.PI) * 0.8;
    const z = -4 - t * 18;
    return [parseFloat(x.toFixed(2)), parseFloat(y.toFixed(2)), parseFloat(z.toFixed(2))];
}

// ── Style constants ──────────────────────────────────
const S = {
    overlay: {
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        overflowY: 'hidden',       // outer wrapper never scrolls
        display: 'flex',
        flexDirection: 'column' as const,
        background: 'radial-gradient(ellipse at 25% 20%, #1a0533 0%, #060918 55%, #050712 100%)',
        fontFamily: "'Inter', sans-serif",
    } as CSSProperties,

    overlayLaunching: {
        opacity: 0,
        transform: 'scale(1.04)',
        pointerEvents: 'none',
        transition: 'opacity 0.55s ease, transform 0.6s ease',
    } as CSSProperties,

    container: {
        width: '100%',
        maxWidth: '660px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    } as CSSProperties,

    /* Header */
    header: {
        textAlign: 'center',
        marginBottom: '4px',
    } as CSSProperties,

    logoRow: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '22px',
    } as CSSProperties,

    logoIcon: {
        fontSize: '20px',
        color: '#a78bfa',
        filter: 'drop-shadow(0 0 10px #8b5cf6)',
    } as CSSProperties,

    logoText: {
        fontFamily: "'Outfit', sans-serif",
        fontSize: '15px',
        fontWeight: 800,
        background: 'linear-gradient(90deg, #a78bfa, #67e8f9)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        letterSpacing: '-0.01em',
    } as CSSProperties,

    title: {
        fontFamily: "'Outfit', sans-serif",
        fontSize: 'clamp(28px, 5vw, 42px)',
        fontWeight: 900,
        letterSpacing: '-0.035em',
        lineHeight: 1.1,
        marginBottom: '14px',
        background: 'linear-gradient(135deg, #f8fafc 20%, #c4b5fd 60%, #67e8f9 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    } as CSSProperties,

    subtitle: {
        fontSize: '14px',
        color: '#64748b',
        lineHeight: 1.65,
        maxWidth: '440px',
        margin: '0 auto',
    } as CSSProperties,

    /* Entry card */
    entryCard: {
        background: 'rgba(13, 19, 40, 0.75)',
        border: '1px solid rgba(167, 139, 250, 0.18)',
        borderRadius: '20px',
        padding: '24px',
        backdropFilter: 'blur(20px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.55), 0 0 0 1px rgba(167,139,250,0.06) inset',
    } as CSSProperties,

    entryHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '20px',
    } as CSSProperties,

    entryLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.09em',
        textTransform: 'uppercase' as const,
        color: '#475569',
    } as CSSProperties,

    entryLabelIcon: {
        fontSize: '13px',
        color: '#a78bfa',
    } as CSSProperties,

    removeBtn: {
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        border: '1px solid rgba(251,113,133,0.3)',
        background: 'rgba(251,113,133,0.08)',
        color: '#fb7185',
        fontSize: '11px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        transition: 'all 0.2s',
    } as CSSProperties,

    /* Form grid */
    formGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
    } as CSSProperties,

    fieldFull: {
        gridColumn: '1 / -1',
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '7px',
    } as CSSProperties,

    field: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '7px',
    } as CSSProperties,

    label: {
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.07em',
        textTransform: 'uppercase' as const,
        color: '#64748b',
    } as CSSProperties,

    required: {
        color: '#a78bfa',
        marginLeft: '2px',
    } as CSSProperties,

    labelHint: {
        fontSize: '10px',
        fontWeight: 500,
        textTransform: 'none' as const,
        letterSpacing: 0,
        color: '#475569',
    } as CSSProperties,

    input: {
        background: 'rgba(5, 7, 18, 0.7)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(100, 116, 139, 0.22)',
        borderRadius: '10px',
        padding: '10px 14px',
        fontSize: '13px',
        fontFamily: "'Inter', sans-serif",
        color: '#e2e8f0',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box' as const,
        transition: 'border-color 0.2s, box-shadow 0.2s',
    } as CSSProperties,

    textarea: {
        background: 'rgba(5, 7, 18, 0.7)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(100, 116, 139, 0.22)',
        borderRadius: '10px',
        padding: '10px 14px',
        fontSize: '13px',
        fontFamily: "'Inter', sans-serif",
        color: '#e2e8f0',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box' as const,
        resize: 'none' as const,
        lineHeight: 1.6,
        transition: 'border-color 0.2s, box-shadow 0.2s',
    } as CSSProperties,

    /* Type toggle */
    typeToggle: {
        display: 'flex',
        gap: '8px',
    } as CSSProperties,

    typeBtn: {
        flex: 1,
        padding: '10px 0',
        borderRadius: '10px',
        border: '1px solid rgba(100, 116, 139, 0.2)',
        background: 'rgba(5, 7, 18, 0.5)',
        color: '#475569',
        fontSize: '12px',
        fontWeight: 700,
        fontFamily: "'Inter', sans-serif",
        cursor: 'pointer',
        letterSpacing: '0.02em',
        transition: 'all 0.22s ease',
    } as CSSProperties,

    typeBtnActiveExp: {
        background: 'rgba(139, 92, 246, 0.16)',
        border: '1px solid rgba(139, 92, 246, 0.5)',
        color: '#c4b5fd',
        boxShadow: '0 0 18px rgba(139, 92, 246, 0.18)',
    } as CSSProperties,

    typeBtnActiveProj: {
        background: 'rgba(6, 182, 212, 0.12)',
        border: '1px solid rgba(6, 182, 212, 0.45)',
        color: '#67e8f9',
        boxShadow: '0 0 18px rgba(6, 182, 212, 0.14)',
    } as CSSProperties,

    /* Add button */
    addBtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: '100%',
        padding: '14px 0',
        borderRadius: '14px',
        borderWidth: '1px',
        borderStyle: 'dashed',
        borderColor: 'rgba(139, 92, 246, 0.3)',
        background: 'transparent',
        color: '#a78bfa',
        fontSize: '13px',
        fontWeight: 700,
        fontFamily: "'Inter', sans-serif",
        cursor: 'pointer',
        letterSpacing: '0.03em',
        transition: 'all 0.25s ease',
    } as CSSProperties,

    /* Error */
    error: {
        fontSize: '13px',
        color: '#fb7185',
        textAlign: 'center' as const,
        padding: '11px 16px',
        background: 'rgba(251, 113, 133, 0.08)',
        border: '1px solid rgba(251, 113, 133, 0.25)',
        borderRadius: '10px',
    } as CSSProperties,

    /* Divider */
    divider: {
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.2), transparent)',
        border: 'none',
        margin: '4px 0',
    } as CSSProperties,

} as const;


export default function OnboardingScreen({ onLaunch }: OnboardingScreenProps) {
    const [drafts, setDrafts] = useState<DraftNode[]>([makeDraft(0)]);
    const [error, setError] = useState<string | null>(null);
    const [launching, setLaunching] = useState(false);
    const [focusedId, setFocusedId] = useState<string | null>(null);
    const [hoveredAdd, setHoveredAdd] = useState(false);
    const [hoveredLaunch, setHoveredLaunch] = useState(false);


    const addNode = () => setDrafts((p) => [...p, makeDraft(p.length)]);

    const removeNode = (i: number) => setDrafts((p) => p.filter((_, idx) => idx !== i));

    const update = (i: number, field: keyof DraftNode, value: string) =>
        setDrafts((p) => p.map((d, idx) => (idx === i ? { ...d, [field]: value } : d)));

    const handleLaunch = () => {
        setError(null);
        const bad = drafts.findIndex((d) => !d.title.trim() || (d.type === 'experience' && !d.organization.trim()));
        if (bad !== -1) {
            setError(`Entry ${bad + 1} needs a title and organization.`);
            return;
        }
        setLaunching(true);
        // Assign coordinates per type independently
        const expDrafts = drafts.filter((d) => d.type === 'experience');
        const projDrafts = drafts.filter((d) => d.type === 'project');
        const expTotal = expDrafts.length;
        const projTotal = projDrafts.length;
        let expIdx = 0, projIdx = 0;

        const nodes: TimelineNode[] = drafts.map((d) => ({
            id: d.id,
            type: d.type,
            title: d.title.trim(),
            organization: d.organization.trim(),
            description: d.description.trim() || 'No description provided.',
            tags: d.tags.split(',').map((t) => t.trim()).filter(Boolean),
            coordinates:
                d.type === 'experience'
                    ? assignExpCoordinates(expIdx++, expTotal)
                    : assignProjCoordinates(projIdx++, projTotal),
        }));
        setTimeout(() => onLaunch(nodes), 650);
    };

    const focusStyle = (id: string): CSSProperties =>
        focusedId === id
            ? { borderColor: 'rgba(139,92,246,0.6)', boxShadow: '0 0 0 3px rgba(139,92,246,0.13)' }
            : {};

    return (
        <div
            style={{
                ...S.overlay,
                ...(launching ? S.overlayLaunching : {}),
                transition: 'opacity 0.55s ease, transform 0.6s ease',
            }}
        >
            {/* Ambient glow blobs */}
            <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', width: '600px', height: '600px',
                    borderRadius: '50%', top: '-150px', left: '-150px',
                    background: 'radial-gradient(circle, rgba(109,40,217,0.18) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                }} />
                <div style={{
                    position: 'absolute', width: '500px', height: '500px',
                    borderRadius: '50%', bottom: '-100px', right: '-100px',
                    background: 'radial-gradient(circle, rgba(6,182,212,0.13) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                }} />
            </div>

            {/* ── Scrollable body ── */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '48px 20px 24px',
                display: 'flex',
                justifyContent: 'center',
            }}>
                <div style={{ ...S.container, position: 'relative', zIndex: 1 }}>

                    {/* ── Header ── */}
                    <div style={S.header}>
                        <div style={S.logoRow}>
                            <span style={S.logoIcon}>✦</span>
                            <span style={S.logoText}>Portfolio Engine</span>
                        </div>
                        <h1 style={S.title}>Build Your 3D Timeline</h1>
                        <p style={S.subtitle}>
                            Add your experiences and projects below. Each entry becomes an interactive node in your personal 3D universe.
                        </p>
                    </div>

                    {/* ── Entry cards ── */}
                    {drafts.map((draft, i) => (
                        <div key={draft.id} style={S.entryCard}>

                            {/* Card header */}
                            <div style={S.entryHeader}>
                                <div style={S.entryLabel}>
                                    <span style={S.entryLabelIcon}>
                                        {draft.type === 'experience' ? '◆' : '▣'}
                                    </span>
                                    Entry {i + 1}
                                </div>
                                {drafts.length > 1 && (
                                    <button style={S.removeBtn} onClick={() => removeNode(i)} aria-label="Remove">
                                        ✕
                                    </button>
                                )}
                            </div>

                            {/* Type toggle */}
                            <div style={{ ...S.fieldFull, marginBottom: '16px' }}>
                                <span style={S.label}>Type</span>
                                <div style={S.typeToggle}>
                                    <button
                                        style={{
                                            ...S.typeBtn,
                                            ...(draft.type === 'experience' ? S.typeBtnActiveExp : {}),
                                        }}
                                        onClick={() => update(i, 'type', 'experience')}
                                    >
                                        ◆ Experience
                                    </button>
                                    <button
                                        style={{
                                            ...S.typeBtn,
                                            ...(draft.type === 'project' ? S.typeBtnActiveProj : {}),
                                        }}
                                        onClick={() => update(i, 'type', 'project')}
                                    >
                                        ▣ Project
                                    </button>
                                </div>
                            </div>

                            {/* Grid row: Title + Org */}
                            <div style={S.formGrid}>
                                <div style={S.field}>
                                    <label style={S.label} htmlFor={`title-${i}`}>
                                        Title <span style={S.required}>*</span>
                                    </label>
                                    <input
                                        id={`title-${i}`}
                                        style={{ ...S.input, ...focusStyle(`title-${i}`) }}
                                        type="text"
                                        placeholder="e.g. Senior Engineer"
                                        value={draft.title}
                                        onChange={(e) => update(i, 'title', e.target.value)}
                                        onFocus={() => setFocusedId(`title-${i}`)}
                                        onBlur={() => setFocusedId(null)}
                                    />
                                </div>
                                <div style={S.field}>
                                    <label style={S.label} htmlFor={`org-${i}`}>
                                        Organization{draft.type === 'experience' && <span style={S.required}>*</span>}
                                    </label>
                                    <input
                                        id={`org-${i}`}
                                        style={{ ...S.input, ...focusStyle(`org-${i}`) }}
                                        type="text"
                                        placeholder={draft.type === 'experience' ? 'Enter Organization' : 'Enter Organization (optional)'}
                                        value={draft.organization}
                                        onChange={(e) => update(i, 'organization', e.target.value)}
                                        onFocus={() => setFocusedId(`org-${i}`)}
                                        onBlur={() => setFocusedId(null)}
                                    />
                                </div>

                                {/* Description — full width */}
                                <div style={S.fieldFull}>
                                    <label style={S.label} htmlFor={`desc-${i}`}>Description</label>
                                    <textarea
                                        id={`desc-${i}`}
                                        style={{ ...S.textarea, ...focusStyle(`desc-${i}`) }}
                                        rows={2}
                                        placeholder="What did you build or achieve?"
                                        value={draft.description}
                                        onChange={(e) => update(i, 'description', e.target.value)}
                                        onFocus={() => setFocusedId(`desc-${i}`)}
                                        onBlur={() => setFocusedId(null)}
                                    />
                                </div>

                                {/* Tags — full width */}
                                <div style={S.fieldFull}>
                                    <label style={S.label} htmlFor={`tags-${i}`}>
                                        Tags{' '}
                                        <span style={S.labelHint}>(comma-separated)</span>
                                    </label>
                                    <input
                                        id={`tags-${i}`}
                                        style={{ ...S.input, ...focusStyle(`tags-${i}`) }}
                                        type="text"
                                        placeholder="React, TypeScript, Node.js"
                                        value={draft.tags}
                                        onChange={(e) => update(i, 'tags', e.target.value)}
                                        onFocus={() => setFocusedId(`tags-${i}`)}
                                        onBlur={() => setFocusedId(null)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* ── Add entry ── */}
                    <button
                        id="ob-add-entry"
                        style={{
                            ...S.addBtn,
                            ...(hoveredAdd ? {
                                borderColor: 'rgba(139,92,246,0.6)',
                                background: 'rgba(139,92,246,0.07)',
                                transform: 'translateY(-1px)',
                            } : {}),
                        }}
                        onClick={addNode}
                        onMouseEnter={() => setHoveredAdd(true)}
                        onMouseLeave={() => setHoveredAdd(false)}
                    >
                        <span style={{ fontSize: '18px', lineHeight: 1 }}>+</span>
                        Add Another Entry
                    </button>

                </div> {/* close scrollable inner container */}
            </div> {/* close scrollable body */}

            {/* ── Sticky footer: error + launch ── */}
            <div style={{
                flexShrink: 0,
                padding: '14px 20px 20px',
                background: 'linear-gradient(to top, rgba(6,9,24,0.98) 60%, transparent)',
                display: 'flex',
                flexDirection: 'column' as const,
                alignItems: 'center',
                gap: '10px',
                zIndex: 10,
            }}>
                <div style={{ width: '100%', maxWidth: '660px' }}>
                    {error && <p style={{ ...S.error, marginBottom: '10px' }}>⚠ {error}</p>}

                    {/* ── Launch ── */}
                    <button
                        id="ob-launch-btn"
                        style={{
                            width: '100%',
                            padding: '16px 0',
                            borderRadius: '14px',
                            borderWidth: '1px',
                            borderStyle: 'solid',
                            borderColor: hoveredLaunch && !launching ? 'rgba(139,92,246,0.55)' : 'rgba(139,92,246,0.28)',
                            background: hoveredLaunch && !launching
                                ? 'rgba(139,92,246,0.2)'
                                : 'rgba(13,19,40,0.75)',
                            backdropFilter: 'blur(20px) saturate(1.4)',
                            WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
                            color: '#e2e8f0',
                            fontSize: '14px',
                            fontWeight: 800,
                            fontFamily: "'Outfit', sans-serif",
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase' as const,
                            cursor: launching ? 'default' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            boxShadow: hoveredLaunch && !launching
                                ? '0 0 22px rgba(139,92,246,0.25), 0 4px 24px rgba(0,0,0,0.5)'
                                : '0 4px 24px rgba(0,0,0,0.5)',
                            opacity: launching ? 0.7 : 1,
                            transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
                            marginBottom: '20px',
                        }}
                        onClick={handleLaunch}
                        disabled={launching}
                        onMouseEnter={() => setHoveredLaunch(true)}
                        onMouseLeave={() => setHoveredLaunch(false)}
                    >
                        {launching ? (
                            <>
                                <SpinnerIcon />
                                Generating Universe…
                            </>
                        ) : (
                            <>
                                <span style={{ fontSize: '15px', color: '#a78bfa' }}>✦</span>
                                Launch 3D Timeline
                            </>
                        )}
                    </button>
                </div>
            </div> {/* close sticky footer */}
        </div>
    );
}

function SpinnerIcon() {
    return (
        <svg
            width="16" height="16" viewBox="0 0 16 16"
            style={{ animation: 'spin 0.7s linear infinite', flexShrink: 0 }}
        >
            <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
            <path d="M8 2 A6 6 0 0 1 14 8" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}
