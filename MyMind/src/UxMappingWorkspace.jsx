import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, ChevronDown, ChevronRight, Download, ExternalLink, FileJson2, FolderTree, GitBranch, Plus, Route, Save, Trash2, Upload, X } from "lucide-react";
import { createUxMappingCanvasPages, flattenInformationArchitecture, normaliseUxMapping } from "./uxMappingData.js";
import "./uxMapping.css";

const MODULES = [
  { id: "journey", label: "Customer journey", icon: Route },
  { id: "contentMap", label: "Content mapping", icon: GitBranch },
  { id: "informationArchitecture", label: "Information architecture", icon: FolderTree },
];

const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
function downloadCsv(rows, filename) {
  downloadBlob(new Blob([`\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}`], { type: "text/csv;charset=utf-8" }), filename);
}
function csvForModule(module, data) {
  if (module === "journey") return [
    ["Stage", "User goal", "Actions", "Touchpoints", "Pain points", "UX opportunities", "Status", "Evidence / confidence"],
    ...(data.journey.stages || []).map((stage) => [stage.name, stage.goal, stage.actions, stage.touchpoints, stage.painPoints, stage.opportunities, stage.status, stage.evidence]),
  ];
  if (module === "contentMap") return [
    ["Category", "Navigation destinations", "Content purpose", "User needs", "Entry points", "Relationships", "Status", "Evidence"],
    ...(data.contentMap.items || []).map((item) => [item.category, item.destinations, item.purpose, item.userNeeds, item.entryPoints, item.relationships, item.status, item.evidence]),
  ];
  const rows = flattenInformationArchitecture(data.informationArchitecture.root).map((item) => [item.hierarchy, item.parent, item.label, item.kind, item.status, item.audience, item.destination]);
  return [["Hierarchy", "Parent", "Label", "Category", "Status", "Audience", "Destination"], ...rows];
}

const updateTreeNode = (node, targetId, update) => {
  if (node.id === targetId) return update(node);
  return { ...node, children: (node.children || []).map((child) => updateTreeNode(child, targetId, update)) };
};
const removeTreeNode = (node, targetId) => ({ ...node, children: (node.children || []).filter((child) => child.id !== targetId).map((child) => removeTreeNode(child, targetId)) });
const addTreeChild = (node, targetId, child) => {
  if (node.id === targetId) return { ...node, children: [...(node.children || []), child] };
  return { ...node, children: (node.children || []).map((item) => addTreeChild(item, targetId, child)) };
};

function Field({ label, value, onChange, multiline = false, placeholder }) {
  const props = { value: value || "", placeholder: placeholder || `Add ${label.toLowerCase()}`, onChange: (event) => onChange(event.target.value), "aria-label": label };
  return <label className={`ux-field${multiline ? " is-multiline" : ""}`}><span>{label}</span>{multiline ? <textarea rows={3} {...props} /> : <input {...props} />}</label>;
}
function StatusSelect({ value, onChange, label = "Status" }) {
  return <label className="ux-status-select"><span>{label}</span><select aria-label={label} value={value || "current"} onChange={(event) => onChange(event.target.value)}><option value="current">Current</option><option value="proposed">Proposed</option></select></label>;
}
function ModuleHeading({ eyebrow, title, description, action }) {
  return <div className="ux-module-heading"><div><span className="ux-eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>{action}</div>;
}

export function UxMappingWorkspace({ document, onBack, onSave, onSaveTitle, onCreateEmbedCanvas }) {
  const [mapping, setMapping] = useState(() => normaliseUxMapping(document.uxMapping));
  const [title, setTitle] = useState(document.title || "Titan Network UX Mapping Project");
  const [saveStatus, setSaveStatus] = useState("Saved");
  const [notice, setNotice] = useState("");
  const [creatingCanvas, setCreatingCanvas] = useState(false);
  const [expanded, setExpanded] = useState(() => new Set());
  const importRef = useRef(null);
  const saveTimer = useRef(null);
  const noticeTimer = useRef(null);
  const latestRef = useRef({ mapping, title });
  latestRef.current = { mapping, title };

  useEffect(() => {
    setMapping(normaliseUxMapping(document.uxMapping));
    setTitle(document.title || "Titan Network UX Mapping Project");
  }, [document.id]);

  useEffect(() => {
    const timer = window.setTimeout(() => setExpanded(new Set([mapping.informationArchitecture.root.id])), 0);
    return () => window.clearTimeout(timer);
  }, [mapping.informationArchitecture.root.id]);

  useEffect(() => () => { window.clearTimeout(saveTimer.current); window.clearTimeout(noticeTimer.current); }, []);
  useEffect(() => {
    setSaveStatus("Unsaved changes");
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => { void saveCurrentProject(); }, 500);
    return () => window.clearTimeout(saveTimer.current);
  }, [mapping, title]);

  const activeModule = mapping.activeModule || "journey";
  const stageCount = mapping.journey.stages.length;
  const categoryCount = mapping.contentMap.items.length;
  const iaCount = useMemo(() => flattenInformationArchitecture(mapping.informationArchitecture.root).length, [mapping.informationArchitecture.root]);

  const updateMapping = (updater) => setMapping((current) => {
    const next = typeof updater === "function" ? updater(current) : updater;
    return next;
  });
  const saveCurrentProject = async () => {
    window.clearTimeout(saveTimer.current);
    setSaveStatus("Saving…");
    try {
      const result = await onSave({ ...document, title: latestRef.current.title, uxMapping: latestRef.current.mapping, updatedAt: new Date().toISOString() });
      setSaveStatus(result?.status === "local" ? "Saved on this device" : result?.status === "conflict" ? "Save conflict · reload project" : result?.status === "failed" ? "Save unavailable" : "Saved");
      return result;
    } catch {
      setSaveStatus("Save unavailable");
      return { status: "failed" };
    }
  };
  const updateStage = (id, field, value) => updateMapping((current) => ({ ...current, journey: { ...current.journey, stages: current.journey.stages.map((item) => item.id === id ? { ...item, [field]: value } : item) } }));
  const updateContent = (id, field, value) => updateMapping((current) => ({ ...current, contentMap: { ...current.contentMap, items: current.contentMap.items.map((item) => item.id === id ? { ...item, [field]: value } : item) } }));
  const setModule = (id) => updateMapping((current) => ({ ...current, activeModule: id }));
  const showNotice = (message) => {
    setNotice(message);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 3200);
  };
  const exportProject = () => {
    const payload = { type: "mymind-ux-mapping", version: 1, exportedAt: new Date().toISOString(), project: { title, uxMapping: mapping } };
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), `${(title || "titan-network-ux-mapping").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`);
    showNotice("Project JSON exported.");
  };
  const importProject = async (file) => {
    try {
      if (!file || file.size > 10 * 1024 * 1024) throw new Error("Choose a JSON file smaller than 10 MB.");
      const payload = JSON.parse(await file.text());
      const project = payload?.type === "mymind-ux-mapping" && payload.version === 1 ? payload.project : payload?.project || payload;
      if (!project?.uxMapping) throw new Error("This file does not contain a MyMind UX Mapping project.");
      const parsed = normaliseUxMapping(project.uxMapping);
      updateMapping(parsed);
      if (project.title) setTitle(String(project.title).slice(0, 255));
      showNotice("Project imported. Changes are saved automatically.");
    } catch (error) { showNotice(error instanceof Error ? error.message : "Could not import this project."); }
  };
  const exportCurrentModule = () => {
    const stem = (title || "titan-network").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const suffix = activeModule === "journey" ? "customer-journey" : activeModule === "contentMap" ? "content-map" : "information-architecture";
    downloadCsv(csvForModule(activeModule, mapping), `${stem}-${suffix}.csv`);
    showNotice(`${MODULES.find((item) => item.id === activeModule)?.label} exported as CSV.`);
  };
  const createEmbedCanvas = async () => {
    if (!onCreateEmbedCanvas || creatingCanvas) return;
    setCreatingCanvas(true);
    try {
      const result = await saveCurrentProject();
      if (result?.status === "conflict" || result?.status === "failed") {
        showNotice("Save the workspace before creating the case study canvas.");
        return;
      }
      await onCreateEmbedCanvas(latestRef.current.mapping, latestRef.current.title);
    } finally { setCreatingCanvas(false); }
  };
  const setRoot = (update) => updateMapping((current) => ({ ...current, informationArchitecture: { ...current.informationArchitecture, root: typeof update === "function" ? update(current.informationArchitecture.root) : update } }));
  const addStage = () => updateMapping((current) => ({ ...current, journey: { ...current.journey, stages: [...current.journey.stages, { id: `stage-${crypto.randomUUID()}`, name: "New stage", goal: "", actions: "", touchpoints: "", painPoints: "", opportunities: "", status: "proposed", evidence: "Proposed · add research evidence." }] } }));
  const addContent = () => updateMapping((current) => ({ ...current, contentMap: { ...current.contentMap, items: [...current.contentMap.items, { id: `content-${crypto.randomUUID()}`, category: "New category", destinations: "", purpose: "", userNeeds: "", entryPoints: "", relationships: "", status: "proposed", evidence: "Proposed · add a source or research note." }] } }));
  const toggleNode = (id) => setExpanded((current) => { const next = new Set(current); next.has(id) ? next.delete(id) : next.add(id); return next; });
  const setAllExpanded = (expand) => {
    if (!expand) { setExpanded(new Set()); return; }
    const all = new Set();
    const visit = (node) => { all.add(node.id); (node.children || []).forEach(visit); };
    visit(mapping.informationArchitecture.root);
    setExpanded(all);
  };
  const addIaNode = (parentId, kind = "destination") => {
    const id = `ia-${crypto.randomUUID()}`;
    const node = { id, label: kind === "navigation" ? "New category" : "New destination", status: "proposed", kind, audience: "", url: "", children: [] };
    setRoot((root) => addTreeChild(root, parentId, node));
    setExpanded((current) => new Set([...current, parentId, id]));
  };

  return <main className="ux-workspace">
    <header className="ux-topbar">
      <button className="ux-back" onClick={async () => { const result = await saveCurrentProject(); if (result?.status === "conflict" || result?.status === "failed") { showNotice("Changes could not be saved. Export the project JSON before leaving."); return; } onBack(); }} aria-label="Back to all canvases"><ArrowLeft size={17} /></button>
      <div className="ux-brandmark"><span>MM</span><strong>MyMind</strong><i /> <small>UX Mapping</small></div>
      <label className="ux-project-name"><span className="sr-only">Project name</span><input value={title} maxLength={255} onChange={(event) => { setTitle(event.target.value); onSaveTitle?.(event.target.value); }} /></label>
      <div className="ux-save-indicator"><span className={saveStatus === "Saved" || saveStatus === "Saved on this device" ? "is-saved" : ""}>{saveStatus.includes("Saved") ? <Check size={14} /> : <Save size={14} />}</span>{saveStatus}</div>
      <div className="ux-top-actions">{onCreateEmbedCanvas && <button className="ux-create-canvas" onClick={() => void createEmbedCanvas()} disabled={creatingCanvas} aria-label="Create case study canvas" title="Create a standard MyMind canvas with these three maps"><Plus size={15} /> {creatingCanvas ? "Preparing…" : "Create case study canvas"}</button>}<button onClick={() => importRef.current?.click()}><Upload size={15} /> Import JSON</button><input ref={importRef} type="file" accept=".json,application/json" hidden onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) void importProject(file); }} /><button onClick={exportProject}><FileJson2 size={15} /> Export JSON</button><button className="ux-export-csv" onClick={exportCurrentModule}><Download size={15} /> Export CSV</button></div>
    </header>

    <div className="ux-shell">
      <aside className="ux-sidebar">
        <div className="ux-side-intro"><span className="ux-eyebrow">CASE STUDY WORKSPACE</span><h1>Titan Network App</h1><p>Map the member experience, supplied app navigation, and proposed UX improvements.</p></div>
        <nav className="ux-module-nav" aria-label="UX mapping modules">{MODULES.map(({ id, label, icon: Icon }) => <button key={id} className={activeModule === id ? "active" : ""} onClick={() => setModule(id)}><Icon size={17} /><span>{label}</span><ChevronRight size={15} /></button>)}</nav>
        <div className="ux-side-stats"><div><span>{stageCount}</span><small>journey stages</small></div><div><span>{categoryCount}</span><small>content groups</small></div><div><span>{iaCount}</span><small>IA destinations</small></div></div>
        <div className="ux-source-card"><span>CONTENT SOURCE</span>{mapping.source.url ? <a href={mapping.source.url} target="_blank" rel="noreferrer">{mapping.source.label} <ExternalLink size={12} /></a> : <strong>{mapping.source.label}</strong>}<small>Prepared {mapping.source.capturedAt}</small><p>{mapping.source.scope}</p></div>
      </aside>

      <section className="ux-main">
        <div className="ux-canvas-head"><div className="ux-breadcrumb"><span>Workspace</span><ChevronRight size={13} /><strong>{MODULES.find((item) => item.id === activeModule)?.label}</strong></div><div className="ux-legend"><span><i className="current-dot" />In supplied navigation</span><span><i className="proposed-dot" />Proposed improvement</span></div></div>
        <div className="ux-content">
          {activeModule === "journey" && <JourneyModule mapping={mapping} updateMapping={updateMapping} updateStage={updateStage} addStage={addStage} />}
          {activeModule === "contentMap" && <ContentMapModule mapping={mapping} updateMapping={updateMapping} updateContent={updateContent} addContent={addContent} />}
          {activeModule === "informationArchitecture" && <InformationArchitectureModule mapping={mapping} setRoot={setRoot} expanded={expanded} toggleNode={toggleNode} setAllExpanded={setAllExpanded} addIaNode={addIaNode} />}
        </div>
        <footer className="ux-footer"><span>{mapping.source.note}</span>{mapping.source.url && <a href={mapping.source.url} target="_blank" rel="noreferrer">View Titan Network source <ExternalLink size={12} /></a>}</footer>
      </section>
    </div>
    {notice && <div className="ux-notice" role="status"><Check size={15} />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss notice"><X size={14} /></button></div>}
  </main>;
}

function JourneyModule({ mapping, updateMapping, updateStage, addStage }) {
  return <>
    <ModuleHeading eyebrow="MODULE 01 · EXPERIENCE OVER TIME" title={mapping.journey.title} description="A working member journey based on the app navigation you supplied. Validate behavioral assumptions with member research." action={<button className="ux-add-button" onClick={addStage}><Plus size={15} /> Add stage</button>} />
    <div className="ux-context-card"><div className="ux-context-icon"><Route size={19} /></div><Field label="Persona" value={mapping.journey.persona} onChange={(value) => updateMapping((current) => ({ ...current, journey: { ...current.journey, persona: value } }))} /><Field label="Primary goal" value={mapping.journey.goal} onChange={(value) => updateMapping((current) => ({ ...current, journey: { ...current.journey, goal: value } }))} /></div>
    <div className="ux-stage-grid">{mapping.journey.stages.map((stage, index) => <article className={`ux-stage-card ${stage.status === "proposed" ? "is-proposed" : ""}`} key={stage.id}>
      <header><span className="ux-stage-index">{String(index + 1).padStart(2, "0")}</span><input value={stage.name} aria-label="Journey stage" onChange={(event) => updateStage(stage.id, "name", event.target.value)} /><StatusSelect value={stage.status} onChange={(value) => updateStage(stage.id, "status", value)} /><button className="ux-icon-action" aria-label={`Remove ${stage.name}`} onClick={() => updateMapping((current) => ({ ...current, journey: { ...current.journey, stages: current.journey.stages.filter((item) => item.id !== stage.id) } }))}><Trash2 size={14} /></button></header>
      <Field label="User goal" value={stage.goal} multiline onChange={(value) => updateStage(stage.id, "goal", value)} />
      <Field label="Actions" value={stage.actions} multiline onChange={(value) => updateStage(stage.id, "actions", value)} />
      <Field label="Touchpoints" value={stage.touchpoints} multiline onChange={(value) => updateStage(stage.id, "touchpoints", value)} />
      <Field label="Pain points" value={stage.painPoints} multiline onChange={(value) => updateStage(stage.id, "painPoints", value)} />
      <Field label="UX opportunities" value={stage.opportunities} multiline onChange={(value) => updateStage(stage.id, "opportunities", value)} />
      <Field label="Evidence / confidence" value={stage.evidence} multiline onChange={(value) => updateStage(stage.id, "evidence", value)} />
    </article>)}</div>
    <div className="ux-research-note"><strong>Research note</strong><span>Journey stages come from your brief. Pain points and opportunities are hypotheses to validate with interviews, usability sessions, and product data.</span></div>
  </>;
}

function ContentMapModule({ mapping, updateMapping, updateContent, addContent }) {
  return <>
    <ModuleHeading eyebrow="MODULE 02 · CONTENT AND INTENT" title={mapping.contentMap.title} description="Map each supplied app category to its destinations, purpose, audience needs, entry points, and connections." action={<button className="ux-add-button" onClick={addContent}><Plus size={15} /> Add content group</button>} />
    <div className="ux-content-cards">{mapping.contentMap.items.map((item, index) => <article className={`ux-content-card ${item.status === "proposed" ? "is-proposed" : ""}`} key={item.id}>
      <header><span className="ux-stage-index">{String(index + 1).padStart(2, "0")}</span><input value={item.category} aria-label="Content category" onChange={(event) => updateContent(item.id, "category", event.target.value)} /><StatusSelect value={item.status} onChange={(value) => updateContent(item.id, "status", value)} /><button className="ux-icon-action" aria-label={`Remove ${item.category}`} onClick={() => updateMapping((current) => ({ ...current, contentMap: { ...current.contentMap, items: current.contentMap.items.filter((entry) => entry.id !== item.id) } }))}><Trash2 size={14} /></button></header>
      <div className="ux-content-fields"><Field label="Navigation destinations" value={item.destinations} multiline onChange={(value) => updateContent(item.id, "destinations", value)} /><Field label="Content purpose" value={item.purpose} multiline onChange={(value) => updateContent(item.id, "purpose", value)} /><Field label="User needs" value={item.userNeeds} multiline onChange={(value) => updateContent(item.id, "userNeeds", value)} /><Field label="Entry points" value={item.entryPoints} multiline onChange={(value) => updateContent(item.id, "entryPoints", value)} /><Field label="Relationships" value={item.relationships} multiline onChange={(value) => updateContent(item.id, "relationships", value)} /><Field label="Evidence / source" value={item.evidence} multiline onChange={(value) => updateContent(item.id, "evidence", value)} /></div>
    </article>)}</div>
    <div className="ux-research-note"><strong>Relationship model</strong><span>Use relationships to show how Learning connects to Members, Groups, Events, Resources, and FAQs across the app.</span></div>
  </>;
}

function InformationArchitectureModule({ mapping, setRoot, expanded, toggleNode, setAllExpanded, addIaNode }) {
  return <>
    <ModuleHeading eyebrow="MODULE 03 · NAVIGATION HIERARCHY" title={mapping.informationArchitecture.title} description="Edit page labels and destinations, expand or collapse branches, and add proposed nodes without mixing them with current site navigation." action={<div className="ux-tree-actions"><button onClick={() => setAllExpanded(true)}>Expand all</button><button onClick={() => setAllExpanded(false)}>Collapse all</button></div>} />
    <div className="ux-ia-toolbar"><span><FolderTree size={16} /> {flattenInformationArchitecture(mapping.informationArchitecture.root).length} nodes in hierarchy</span><button className="ux-add-button" onClick={() => addIaNode(mapping.informationArchitecture.root.id, "navigation")}><Plus size={15} /> Add top-level category</button></div>
    <div className="ux-tree-card"><TreeNode node={mapping.informationArchitecture.root} depth={0} expanded={expanded} toggleNode={toggleNode} setRoot={setRoot} addIaNode={addIaNode} /></div>
    <div className="ux-research-note"><strong>Source scope</strong><span>{mapping.informationArchitecture.legend}</span></div>
  </>;
}

function TreeNode({ node, depth, expanded, toggleNode, setRoot, addIaNode }) {
  const hasChildren = node.children?.length > 0;
  const open = expanded.has(node.id);
  const update = (patch) => setRoot((root) => updateTreeNode(root, node.id, (target) => ({ ...target, ...patch })));
  const remove = () => setRoot((root) => removeTreeNode(root, node.id));
  return <div className="ux-tree-branch">
    <div className={`ux-tree-row ${node.status === "proposed" ? "is-proposed" : ""}`} style={{ "--tree-depth": depth }}>
      <button className="ux-tree-toggle" onClick={() => toggleNode(node.id)} aria-label={`${open ? "Collapse" : "Expand"} ${node.label}`} disabled={!hasChildren}>{hasChildren ? open ? <ChevronDown size={15} /> : <ChevronRight size={15} /> : <span />}</button>
      <button className={`ux-tree-type ${node.kind === "navigation" ? "is-category" : ""}`} title="Switch between navigation category and destination" aria-label={`Change ${node.label} type`} onClick={() => update({ kind: node.kind === "navigation" ? "destination" : "navigation" })}>{node.kind === "navigation" ? "CAT" : "PAGE"}</button>
      <input className="ux-tree-label" value={node.label || ""} aria-label="Navigation label" onChange={(event) => update({ label: event.target.value })} />
      <StatusSelect value={node.status} onChange={(value) => update({ status: value })} />
      <input className="ux-tree-audience" value={node.audience || ""} placeholder="Audience" aria-label="Audience" onChange={(event) => update({ audience: event.target.value })} />
      <input className="ux-tree-url" value={node.url || ""} placeholder="Destination URL" aria-label="Destination URL" onChange={(event) => update({ url: event.target.value })} />
      <button className="ux-icon-action" onClick={() => addIaNode(node.id, node.kind === "navigation" ? "destination" : "destination")} aria-label={`Add child under ${node.label}`}><Plus size={14} /></button>
      {depth > 0 && <button className="ux-icon-action" onClick={remove} aria-label={`Remove ${node.label}`}><Trash2 size={14} /></button>}
    </div>
    {hasChildren && open && <div className="ux-tree-children">{node.children.map((child) => <TreeNode key={child.id} node={child} depth={depth + 1} expanded={expanded} toggleNode={toggleNode} setRoot={setRoot} addIaNode={addIaNode} />)}</div>}
  </div>;
}
