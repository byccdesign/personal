export const TITAN_SOURCE_CAPTURED = "2026-11-15";

const navNode = (id, label, children = [], extra = {}) => ({
  id, label, status: "current", kind: "navigation", url: "", children, ...extra,
});

const pageNode = (id, label, extra = {}) => ({
  id, label, status: "current", kind: "destination", url: "", children: [], ...extra,
});

export function createTitanUxMapping() {
  return {
    schemaVersion: 1,
    projectType: "titan-network-app-case-study",
    source: {
      label: "Project brief · Titan Network app navigation",
      url: "",
      capturedAt: TITAN_SOURCE_CAPTURED,
      scope: "Navigation names and categories were supplied for the Titan Network app case study.",
      note: "Current labels reflect the supplied navigation. Member behavior, pain points, and opportunities are working hypotheses to validate with research.",
    },
    activeModule: "journey",
    journey: {
      title: "Member experience · Discover to Return",
      persona: "A Titan Network member who wants to understand the community, learn, connect with peers, and find a reason to return.",
      goal: "Find a useful starting point, make progress, build relationships, participate, and continue where they left off.",
      stages: [
        { id: "discover", name: "Discover", goal: "Understand what Titan Network offers and whether it is relevant to me.", actions: "Arrive from an invitation, shared link, or direct visit; scan the home experience.", touchpoints: "Home · invitation or shared entry point", painPoints: "A first-time member may see several destinations without knowing which one is the best starting point. (Hypothesis)", opportunities: "Give new and returning members a clear first step and a concise view of what they can do here.", status: "current", evidence: "Journey stage supplied in the project brief. Home is a listed navigation destination; behavior and friction need validation." },
        { id: "explore", name: "Explore", goal: "Choose a learning, community, event, or help path that matches my intent.", actions: "Browse Learning, Community, Engagement, and Knowledge; compare available destinations.", touchpoints: "Primary navigation · Foundation Series · Project Zero · Masterclass · Topics · Members · Groups · Events · Resources · How to Library · FAQs", painPoints: "Learning content and knowledge resources may overlap, making the right entry point hard to predict. (Hypothesis)", opportunities: "Describe each destination by member intent and show clear cross-links when content belongs in more than one path.", status: "current", evidence: "Categories and labels come from the supplied app navigation. Findability friction is a hypothesis." },
        { id: "learn", name: "Learn", goal: "Build understanding at the right level and know what to do next.", actions: "Start a Foundation Series, explore Project Zero or Masterclass, or follow a Topic.", touchpoints: "Learning · Foundation Series · Project Zero · Masterclass · Topics · Resources · How to Library · FAQs", painPoints: "The sequence, expected time, and relationship among programs may not be clear before starting. (Hypothesis)", opportunities: "Show level, learning outcomes, progress, and a relevant next lesson or resource.", status: "current", evidence: "Learning destinations come from the supplied app navigation. Program structure and progress behavior need product research." },
        { id: "connect", name: "Connect", goal: "Find members and groups related to what I am learning or interested in.", actions: "Browse Members and Groups; look for shared interests, questions, or active discussions.", touchpoints: "Community · Members · Groups · Topics · Learning", painPoints: "The navigation list does not show how a course or topic connects to people and groups. (Hypothesis)", opportunities: "Link learning topics to relevant members and groups, with enough context to choose where to join.", status: "current", evidence: "Community destinations come from the supplied app navigation. Cross-module discovery is a proposed improvement." },
        { id: "participate", name: "Participate", goal: "Take a useful next step and feel comfortable contributing.", actions: "Join a group, attend an event, ask a question, or share a learning milestone. (Hypothesis)", touchpoints: "Groups · Events · Members · Learning", painPoints: "Event expectations and the first action in a group may not be obvious to a new participant. (Hypothesis)", opportunities: "Set expectations before joining or attending, then offer a simple follow-up action connected to the member's goal.", status: "current", evidence: "Events and Groups are supplied navigation destinations. Specific participation flows require validation." },
        { id: "return", name: "Return", goal: "Resume progress and find new activity that matters to me.", actions: "Continue a program, revisit a resource, check group discussions, or find an upcoming event. (Hypothesis)", touchpoints: "Home · Learning · Community · Engagement · Knowledge", painPoints: "Members may have to remember where they left off or search across multiple categories. (Hypothesis)", opportunities: "Make progress, saved resources, relevant group activity, and upcoming events easy to resume from Home.", status: "current", evidence: "Return stage supplied in the project brief. Continue and personalization features are recommendations to validate." },
      ],
    },
    contentMap: {
      title: "Titan Network app · content map",
      items: [
        { id: "home", category: "Home", destinations: "Home", purpose: "Orient members, surface relevant activity, and provide a clear route into the app.", userNeeds: "Know what is available, where to start, and what needs attention now.", entryPoints: "Home tab · invitation · shared or deep link · return visit", relationships: "Entry point to Learning, Community, Events, and Knowledge; return point for progress and updates.", status: "current", evidence: "Home is listed in the supplied app navigation." },
        { id: "learning", category: "Learning", destinations: "Foundation Series · Project Zero · Masterclass · Topics", purpose: "Support structured programs and exploratory learning around Titan Network topics.", userNeeds: "Understand level, outcomes, sequence, time commitment, progress, and the next useful lesson.", entryPoints: "Learning navigation · Home recommendations · Topics · contextual links", relationships: "Topics connect learning to related Members and Groups; programs link to Resources and How to Library.", status: "current", evidence: "Category and destinations are listed in the supplied app navigation." },
        { id: "community", category: "Community", destinations: "Members · Groups", purpose: "Help members discover people, find peers, and build relationships around shared interests.", userNeeds: "Find relevant people and groups, understand what a group is for, and know how to participate.", entryPoints: "Community navigation · topic or member profile · event follow-up", relationships: "Groups connect to Topics, Learning programs, and related Events; Members surface relevant expertise.", status: "current", evidence: "Category and destinations are listed in the supplied app navigation." },
        { id: "engagement", category: "Engagement", destinations: "Events", purpose: "Turn interest into timely participation through community and learning events.", userNeeds: "Find relevant events, understand format and expectations, and know the next action.", entryPoints: "Engagement navigation · Home upcoming events · group invitation", relationships: "Events connect to related Learning topics, hosts or Members, and relevant Groups.", status: "current", evidence: "Category and destination are listed in the supplied app navigation." },
        { id: "knowledge", category: "Knowledge", destinations: "Resources · How to Library · FAQs", purpose: "Provide reference material, task guidance, and answers members can find when needed.", userNeeds: "Locate a trustworthy answer quickly and know which resource applies to their situation.", entryPoints: "Knowledge navigation · in-flow contextual links · FAQ/search", relationships: "Resources and how-to articles support Learning programs and Group participation; FAQs support all app areas.", status: "current", evidence: "Category and destinations are listed in the supplied app navigation." },
        { id: "cross-links", category: "Cross-domain discovery", destinations: "Learning ↔ Community · Learning ↔ Knowledge · Events ↔ Groups", purpose: "Make relationships between learning, peers, events, and practical help visible at the moment they are useful.", userNeeds: "Move from learning to people, from questions to an answer, and from interest to an event without restarting navigation.", entryPoints: "Contextual links on lessons, topic, group, event, and resource pages", relationships: "Contextual links appear on program, topic, resource, event, and group pages.", status: "proposed", evidence: "UX recommendation based on the supplied navigation domains; validate through member research." },
      ],
    },
    informationArchitecture: {
      title: "Titan Network app · information architecture",
      root: navNode("titan-app", "Titan Network App", [
        pageNode("home", "Home", { audience: "All members" }),
        navNode("learning", "Learning", [
          pageNode("foundation-series", "Foundation Series"),
          pageNode("project-zero", "Project Zero"),
          pageNode("masterclass", "Masterclass"),
          pageNode("topics", "Topics"),
        ]),
        navNode("community", "Community", [
          pageNode("members", "Members"),
          pageNode("groups", "Groups"),
        ]),
        navNode("engagement", "Engagement", [pageNode("events", "Events")]),
        navNode("knowledge", "Knowledge", [
          pageNode("resources", "Resources"),
          pageNode("how-to-library", "How to Library"),
          pageNode("faqs", "FAQs"),
        ]),
        navNode("proposed-improvements", "Proposed navigation improvements", [
          pageNode("proposed-learning-path", "Show progress and Continue Learning", { status: "proposed", kind: "recommendation" }),
          pageNode("proposed-contextual-links", "Connect topics to relevant Members and Groups", { status: "proposed", kind: "recommendation" }),
          pageNode("proposed-knowledge-search", "Search Resources, How to Library, and FAQs together", { status: "proposed", kind: "recommendation" }),
          pageNode("proposed-event-context", "Link Events to related learning and groups", { status: "proposed", kind: "recommendation" }),
        ], { status: "proposed", kind: "recommendation" }),
      ]),
      legend: "Current = navigation label or content destination supplied for the Titan Network app. Proposed = UX recommendation, kept separate from the current structure. Journey behavior and pain points are hypotheses pending member research.",
    },
  };
}

export function normaliseUxMapping(value) {
  const fallback = createTitanUxMapping();
  if (!value || typeof value !== "object" || value.schemaVersion !== 1) return fallback;
  return {
    ...fallback,
    ...value,
    activeModule: ["journey", "contentMap", "informationArchitecture"].includes(value.activeModule) ? value.activeModule : fallback.activeModule,
    journey: { ...fallback.journey, ...(value.journey || {}), stages: Array.isArray(value.journey?.stages) ? value.journey.stages : fallback.journey.stages },
    contentMap: { ...fallback.contentMap, ...(value.contentMap || {}), items: Array.isArray(value.contentMap?.items) ? value.contentMap.items : fallback.contentMap.items },
    informationArchitecture: { ...fallback.informationArchitecture, ...(value.informationArchitecture || {}), root: value.informationArchitecture?.root || fallback.informationArchitecture.root },
  };
}

export function flattenInformationArchitecture(root, parent = "", path = [], output = []) {
  if (!root) return output;
  const nextPath = [...path, root.label || "Untitled"];
  output.push({ hierarchy: nextPath.join(" / "), parent: parent || "—", label: root.label || "", kind: root.kind || "navigation", status: root.status || "current", audience: root.audience || "", destination: root.url || "" });
  (root.children || []).forEach((child) => flattenInformationArchitecture(child, root.label || "", nextPath, output));
  return output;
}

export function createUxMappingCanvasPages(mapping) {
  const data = normaliseUxMapping(mapping);
  const textNode = (id, x, y, width, height, label, fontSize, color = "slate") => ({ id, type: "text", x, y, width, height, label, fontSize, textFit: "free", color });
  const makePage = (id, name, nodes, edges = []) => ({ id, name, nodes, edges, drawings: [], annotations: [] });
  const journeyStages = data.journey.stages || [];
  const journeyRows = [
    ["Journey lens", ...journeyStages.map((stage) => stage.name)],
    ["User goal", ...journeyStages.map((stage) => stage.goal)],
    ["Actions", ...journeyStages.map((stage) => stage.actions)],
    ["Touchpoints", ...journeyStages.map((stage) => stage.touchpoints)],
    ["Pain points", ...journeyStages.map((stage) => stage.painPoints)],
    ["UX opportunities", ...journeyStages.map((stage) => stage.opportunities)],
  ];
  const journeyColumns = [172, ...journeyStages.map(() => 258)];
  const journeyPage = makePage("journey-map", "01 · Customer Journey", [
    textNode("journey-heading", 70, 36, 1560, 48, data.journey.title, 32),
    textNode("journey-subheading", 74, 91, 1640, 34, `Persona: ${data.journey.persona}  ·  Primary goal: ${data.journey.goal}`, 14),
    { id: "journey-matrix", type: "table", x: 70, y: 158, width: journeyColumns.reduce((sum, value) => sum + value, 0), height: 680, label: "Member journey map", rows: journeyRows, columnWidths: journeyColumns, rowHeights: [48, 112, 124, 96, 124, 124], columnTones: ["slate", "aqua", "blue", "violet", "amber", "blue", "aqua"] },
    textNode("journey-method", 74, 861, 1640, 42, "Working journey · Pain points and UX opportunities are hypotheses based on the supplied navigation; validate with member interviews and product data.", 14, "violet"),
  ]);

  const contentRows = [
    ["Content domain", "Categories / destinations", "Content purpose", "Audience needs", "Entry points", "Relationships"],
    ...data.contentMap.items.map((item) => [item.category, item.destinations, item.purpose, item.userNeeds, item.entryPoints || "", item.relationships]),
  ];
  const contentColumns = [168, 235, 280, 280, 220, 310];
  const contentPage = makePage("content-map", "02 · Content Mapping", [
    textNode("content-heading", 70, 36, 1560, 48, data.contentMap.title, 32),
    textNode("content-subheading", 74, 91, 1640, 34, "Map the supplied navigation to its purpose, audience needs, entry points, and connections across the member experience.", 14),
    { id: "content-matrix", type: "table", x: 70, y: 158, width: contentColumns.reduce((sum, value) => sum + value, 0), height: 740, label: "Content map", rows: contentRows, columnWidths: contentColumns, rowHeights: [50, 102, 118, 108, 104, 125, 118], columnTones: ["slate", "aqua", "blue", "violet", "amber", "blue"] },
    textNode("content-method", 74, 860, 1640, 42, "Solid structure = navigation supplied in the brief. Proposed cross-domain links are recommendations for validation.", 14, "violet"),
  ]);

  const root = data.informationArchitecture.root;
  const primaryNodes = (root.children || []).filter((node) => node.status !== "proposed");
  const proposals = (root.children || []).filter((node) => node.status === "proposed");
  const primaryX = [85, 405, 725, 1045, 1365];
  const parentNodes = primaryNodes.map((node, index) => ({
    id: `ia-${node.id}`,
    x: primaryX[index] ?? 85 + index * 320,
    y: 285,
    label: node.label,
    subtitle: node.id === "home" ? "Member entry and return point" : `${node.children?.length || 0} navigation destinations`,
    icon: ({ learning: "book", community: "users", engagement: "calendar", knowledge: "list", home: "home" })[node.id] || "layers",
    color: (node.status === "proposed" ? "violet" : ["aqua", "blue", "violet", "amber", "slate"][index % 5]),
    ...(node.status === "proposed" ? { status: "proposed" } : {}),
  }));
  const sitemapNodes = [
    textNode("ia-heading", 70, 30, 1560, 48, data.informationArchitecture.title, 32),
    textNode("ia-subheading", 74, 84, 1640, 34, "Primary navigation and supplied content hierarchy · Solid connectors show parent/child structure; dashed connectors show proposed cross-domain relationships.", 14),
    { id: "ia-root", x: 725, y: 145, label: root.label, subtitle: "Primary navigation", icon: "home", color: "violet" },
    ...parentNodes,
  ];
  const sitemapEdges = parentNodes.map((node) => ({ id: `ia-root-${node.id}`, source: "ia-root", target: node.id, sourcePort: "bottom", targetPort: "top", bendAxis: "y", routing: "orthogonal", label: "" }));
  primaryNodes.forEach((category, categoryIndex) => {
    (category.children || []).forEach((child, childIndex) => {
      const id = `ia-${child.id}`;
      const y = 455 + childIndex * 118;
      sitemapNodes.push({ id, x: primaryX[categoryIndex] ?? 85 + categoryIndex * 320, y, label: child.label, subtitle: category.label, icon: "file", color: ["aqua", "blue", "violet", "amber", "slate"][categoryIndex % 5] });
      sitemapEdges.push({ id: `ia-${category.id}-${child.id}`, source: `ia-${category.id}`, target: id, sourcePort: "bottom", targetPort: "top", bendAxis: "y", routing: "orthogonal", label: "" });
    });
  });
  const learningId = `ia-${primaryNodes.find((node) => node.id === "learning")?.id}`;
  const communityId = `ia-${primaryNodes.find((node) => node.id === "community")?.id}`;
  const knowledgeId = `ia-${primaryNodes.find((node) => node.id === "knowledge")?.id}`;
  if (primaryNodes.some((node) => node.id === "learning") && primaryNodes.some((node) => node.id === "community")) sitemapEdges.push({ id: "ia-cross-learning-community", source: learningId, target: communityId, sourcePort: "right", targetPort: "left", bendAxis: "x", routing: "orthogonal", lineStyle: "dashed", label: "Proposed · peer learning" });
  if (primaryNodes.some((node) => node.id === "learning") && primaryNodes.some((node) => node.id === "knowledge")) sitemapEdges.push({ id: "ia-cross-learning-knowledge", source: learningId, target: knowledgeId, sourcePort: "right", targetPort: "left", bendAxis: "x", routing: "orthogonal", lineStyle: "dashed", label: "Proposed · learning support" });
  const proposalItems = proposals.flatMap((proposal) => proposal.children || [{ id: proposal.id, label: proposal.label }]);
  if (proposalItems.length) {
    sitemapNodes.push({ id: "ia-proposal-branch", x: 725, y: 945, label: proposals[0]?.label || "Proposed improvements", subtitle: "Separate from supplied navigation", icon: "sparkle", color: "violet" });
    sitemapNodes.push(textNode("ia-proposal-heading", 74, 895, 1500, 32, "PROPOSED NAVIGATION IMPROVEMENTS", 17, "violet"));
    proposalItems.forEach((proposal, proposalIndex) => {
      const id = `ia-proposal-${proposal.id}`;
      sitemapNodes.push({ id, x: 75 + proposalIndex * 400, y: 1075, label: proposal.label, subtitle: "Recommendation", icon: "sparkle", color: "violet" });
      sitemapEdges.push({ id: `ia-proposal-branch-${proposal.id}`, source: "ia-proposal-branch", target: id, sourcePort: "bottom", targetPort: "top", bendAxis: "y", routing: "orthogonal", lineStyle: "dashed", label: "" });
    });
  }
  const sitemapPage = makePage("information-architecture", "03 · Information Architecture", sitemapNodes, sitemapEdges);

  return [journeyPage, contentPage, sitemapPage];
}
