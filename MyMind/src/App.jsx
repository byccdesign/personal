import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal, renderToStaticMarkup } from "react-dom";
import {
  Download as ArrowDownTrayIcon,
  ArrowLeft as ArrowLeftIcon,
  MoveRight as ArrowLongRightIcon,
  RefreshCw as ArrowPathIcon,
  ArrowRight as ArrowRightIcon,
  ArrowUp as ArrowUpIcon,
  ExternalLink as ArrowTopRightOnSquareIcon,
  GraduationCap as AcademicCapIcon,
  AlignLeft as Bars3BottomLeftIcon,
  AlignRight as Bars3BottomRightIcon,
  AlignCenter as Bars3CenterLeftIcon,
  Bell as BellIcon,
  Zap as BoltIcon,
  Briefcase as BriefcaseIcon,
  Landmark as BuildingLibraryIcon,
  Bug as BugAntIcon,
  Camera as CameraIcon,
  CalendarDays as CalendarDaysIcon,
  BarChart3 as ChartBarIcon,
  MessageCircle as ChatBubbleLeftEllipsisIcon,
  Check as CheckIcon,
  ChevronDown as ChevronDownIcon,
  Database as CircleStackIcon,
  Cloud as CloudIcon,
  Code as CodeBracketIcon,
  Settings as Cog6ToothIcon,
  Box as CubeIcon,
  DollarSign as CurrencyDollarIcon,
  MousePointerClick as CursorArrowRaysIcon,
  MousePointer2 as CursorArrowRippleIcon,
  Copy as DocumentDuplicateIcon,
  FileText as DocumentTextIcon,
  EyeOff as EyeSlashIcon,
  Eye as EyeIcon,
  Mail as EnvelopeIcon,
  Flag as FlagIcon,
  FolderOpen as FolderOpenIcon,
  Globe as GlobeAmericasIcon,
  Hand as HandRaisedIcon,
  Heart as HeartIcon,
  Home as HomeIcon,
  Heading1 as H1Icon,
  Key as KeyIcon,
  Lightbulb as LightBulbIcon,
  Link as LinkIcon,
  List as ListBulletIcon,
  ZoomOut as MagnifyingGlassMinusIcon,
  Search as MagnifyingGlassIcon,
  ZoomIn as MagnifyingGlassPlusIcon,
  MapPin as MapPinIcon,
  Megaphone as MegaphoneIcon,
  Minus as MinusIcon,
  Music as MusicalNoteIcon,
  Phone as PhoneIcon,
  Plus as PlusIcon,
  Image as PhotoIcon,
  Pencil as PencilIcon,
  Pause as PauseIcon,
  Play as PlayIcon,
  HelpCircle as QuestionMarkCircleIcon,
  Rocket as RocketLaunchIcon,
  LogOut as ArrowRightStartOnRectangleIcon,
  ShieldCheck as ShieldCheckIcon,
  ShoppingCart as ShoppingCartIcon,
  Share2 as ShareIcon,
  Sparkles as SparklesIcon,
  LayoutGrid as Squares2X2Icon,
  CircleStop as StopCircleIcon,
  Palette as SwatchIcon,
  Star as StarIcon,
  Tag as TagIcon,
  Trash2 as TrashIcon,
  Truck as TruckIcon,
  CircleUserRound as UserCircleIcon,
  Users as UsersIcon,
  Scan as ViewfinderCircleIcon,
  Wrench as WrenchScrewdriverIcon,
  X as XMarkIcon,
  Undo2,
  Redo2,
  StickyNote,
  Network,
  Workflow,
  Search,
  ArrowUpToLine,
  ArrowDownToLine,
  Group,
  Ungroup,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import * as HeroOutlineIcons from "@heroicons/react/24/outline";
import { jsPDF } from "jspdf";
import { getStroke } from "perfect-freehand";
import { unzipSync } from "fflate";
import { UxMappingWorkspace } from "./UxMappingWorkspace.jsx";
import { createTitanUxMapping, createUxMappingCanvasPages } from "./uxMappingData.js";
import penIcon from "./Assets/pen.png";
import penActiveIcon from "./Assets/pen-active.png";
import highlighterIcon from "./Assets/highlighter.png";
import highlighterActiveIcon from "./Assets/highlighter-active.png";

function adaptHeroIcon(Icon) {
  return function HeroIconAdapter({ size = 24, weight: _weight, ...props }) {
    return <Icon width={size} height={size} {...props} />;
  };
}

const HERO_ICON_ENTRIES = Object.entries(LucideIcons)
  .filter(([name, component]) => name.endsWith("Icon") && name !== "Icon" && typeof component === "object")
  .sort(([a], [b]) => a.localeCompare(b));


const ArrowLeft = adaptHeroIcon(ArrowLeftIcon);
const ArrowLine = adaptHeroIcon(ArrowLongRightIcon);
const ArrowRight = adaptHeroIcon(ArrowRightIcon);
const ArrowUp = adaptHeroIcon(ArrowUpIcon);
const AcademicCap = adaptHeroIcon(AcademicCapIcon);
const Bell = adaptHeroIcon(BellIcon);
const Bolt = adaptHeroIcon(BoltIcon);
const Briefcase = adaptHeroIcon(BriefcaseIcon);
const OpenExternal = adaptHeroIcon(ArrowTopRightOnSquareIcon);
const ArrowsClockwise = adaptHeroIcon(ArrowPathIcon);
const Brain = adaptHeroIcon(LightBulbIcon);
const Buildings = adaptHeroIcon(BuildingLibraryIcon);
const Bug = adaptHeroIcon(BugAntIcon);
const Camera = adaptHeroIcon(CameraIcon);
const CalendarBlank = adaptHeroIcon(CalendarDaysIcon);
const CaretDown = adaptHeroIcon(ChevronDownIcon);
const ChartLineUp = adaptHeroIcon(ChartBarIcon);
const Check = adaptHeroIcon(CheckIcon);
const ChatCircleDots = adaptHeroIcon(ChatBubbleLeftEllipsisIcon);
const CirclesFour = adaptHeroIcon(Squares2X2Icon);
const Cloud = adaptHeroIcon(CloudIcon);
const Code = adaptHeroIcon(CodeBracketIcon);
const Cube = adaptHeroIcon(CubeIcon);
const Copy = adaptHeroIcon(DocumentDuplicateIcon);
const CursorClick = adaptHeroIcon(CursorArrowRaysIcon);
const LinkNodes = adaptHeroIcon(CursorArrowRippleIcon);
const Database = adaptHeroIcon(CircleStackIcon);
const Dollar = adaptHeroIcon(CurrencyDollarIcon);
const DownloadSimple = adaptHeroIcon(ArrowDownTrayIcon);
const Logout = adaptHeroIcon(ArrowRightStartOnRectangleIcon);
const FileJpg = adaptHeroIcon(DocumentTextIcon);
const FilePdf = adaptHeroIcon(DocumentTextIcon);
const FileSvg = adaptHeroIcon(DocumentTextIcon);
const FileText = adaptHeroIcon(DocumentTextIcon);
const EyeSlash = adaptHeroIcon(EyeSlashIcon);
const Eye = adaptHeroIcon(EyeIcon);
const Envelope = adaptHeroIcon(EnvelopeIcon);
const Flag = adaptHeroIcon(FlagIcon);
const FolderOpen = adaptHeroIcon(FolderOpenIcon);
const Hand = adaptHeroIcon(HandRaisedIcon);
const Heart = adaptHeroIcon(HeartIcon);
const Home = adaptHeroIcon(HomeIcon);
const HeadingOne = adaptHeroIcon(H1Icon);
const Key = adaptHeroIcon(KeyIcon);
const Gear = adaptHeroIcon(Cog6ToothIcon);
const GlobeHemisphereWest = adaptHeroIcon(GlobeAmericasIcon);
const LinkSimple = adaptHeroIcon(LinkIcon);
const Lightbulb = adaptHeroIcon(LightBulbIcon);
const ListBullets = adaptHeroIcon(ListBulletIcon);
const MagnifyingGlassMinus = adaptHeroIcon(MagnifyingGlassMinusIcon);
const MagnifyingGlass = adaptHeroIcon(MagnifyingGlassIcon);
const MagnifyingGlassPlus = adaptHeroIcon(MagnifyingGlassPlusIcon);
const MapPin = adaptHeroIcon(MapPinIcon);
const Megaphone = adaptHeroIcon(MegaphoneIcon);
const Minus = adaptHeroIcon(MinusIcon);
const Plus = adaptHeroIcon(PlusIcon);
const Music = adaptHeroIcon(MusicalNoteIcon);
const Phone = adaptHeroIcon(PhoneIcon);
const TextBlock = adaptHeroIcon(Bars3BottomLeftIcon);
const TextAlignCenter = adaptHeroIcon(Bars3CenterLeftIcon);
const TextAlignRight = adaptHeroIcon(Bars3BottomRightIcon);
const AlignLeft = adaptHeroIcon(Bars3BottomLeftIcon);
const Photo = adaptHeroIcon(PhotoIcon);
const Pen = adaptHeroIcon(PencilIcon);
const Pause = adaptHeroIcon(PauseIcon);
const Play = adaptHeroIcon(PlayIcon);
const HelpCircle = adaptHeroIcon(QuestionMarkCircleIcon);
const Palette = adaptHeroIcon(SwatchIcon);
const RocketLaunch = adaptHeroIcon(RocketLaunchIcon);
const Shield = adaptHeroIcon(ShieldCheckIcon);
const ShoppingCart = adaptHeroIcon(ShoppingCartIcon);
const ShareNetwork = adaptHeroIcon(ShareIcon);
const Sparkle = adaptHeroIcon(SparklesIcon);
const StopCircle = adaptHeroIcon(StopCircleIcon);
const Star = adaptHeroIcon(StarIcon);
const Tag = adaptHeroIcon(TagIcon);
const Trash = adaptHeroIcon(TrashIcon);
const Truck = adaptHeroIcon(TruckIcon);
const UserCircle = adaptHeroIcon(UserCircleIcon);
const Users = adaptHeroIcon(UsersIcon);
const Viewfinder = adaptHeroIcon(ViewfinderCircleIcon);
const Wrench = adaptHeroIcon(WrenchScrewdriverIcon);
const X = adaptHeroIcon(XMarkIcon);

const STORAGE_KEY = "mymind.documents.v1";
const STORAGE_INDEX_KEY = "mymind.documentIndex.v2";
const STORAGE_DOCUMENT_PREFIX = "mymind.document.v2.";
const STORAGE_METADATA_KEY = "mymind.documentMetadata.v3";
const DOCUMENT_CACHE_DB = "mymind-document-cache";
const DOCUMENT_CACHE_STORE = "documents";
const FOLDERS_KEY = "mymind.folders.v1";
const DOCUMENT_DRAG_TYPE = "application/x-mymind-document-id";
const ANNOTATION_TOKEN_KEY = "mymind.annotationTokens.v1";
const PRESENCE_CLIENT_KEY = "mymind.presenceClient.v1";
const NODE_SIZE = { width: 184, height: 82 };
const APP_BASE = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
const AVATAR_COLORS = ["#596dec", "#8a70e8", "#43a6a1", "#d07b55", "#b56591", "#5e8bbf"];

function participantAvatarColor(value, offset = 0) {
  const hash = Array.from(String(value || "guest")).reduce((total, character) => total + character.charCodeAt(0), offset);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function presenceClientId() {
  try {
    const existing = sessionStorage.getItem(PRESENCE_CLIENT_KEY);
    if (existing) return existing;
    const next = globalThis.crypto?.randomUUID?.() || uid("presence");
    sessionStorage.setItem(PRESENCE_CLIENT_KEY, next);
    return next;
  } catch {
    return uid("presence");
  }
}

function annotationTokens() {
  try { return JSON.parse(localStorage.getItem(ANNOTATION_TOKEN_KEY) || "{}"); }
  catch { return {}; }
}

function rememberAnnotationToken(id, token) {
  if (!id || !token) return;
  const tokens = annotationTokens();
  tokens[id] = token;
  localStorage.setItem(ANNOTATION_TOKEN_KEY, JSON.stringify(tokens));
}

const palette = {
  blue: { accent: "#4f6df5", soft: "#eef1ff" },
  aqua: { accent: "#53cbd4", soft: "#eafafb" },
  amber: { accent: "#daa93b", soft: "#fff7df" },
  violet: { accent: "#8b6ff3", soft: "#f3efff" },
  slate: { accent: "#697386", soft: "#f0f2f5" },
};

const ONBOARDING_FLOW_PROMPT = `A new customer starts onboarding.
Show a welcome screen, then ask them to create an account and verify their email.
Help them set up their workspace, then ask whether they want to invite teammates.
If yes, let them invite teammates. If no, skip invitations.
Bring both paths to the product dashboard and finish onboarding.`;

const ONBOARDING_FLOW_SAMPLE = {
  title: "Customer onboarding flow",
  nodes: [
    { id: "start", title: "Start onboarding", description: "New customer enters the product", type: "start", column: 0, row: 1 },
    { id: "welcome", title: "Welcome screen", description: "Set expectations and explain the value", type: "process", column: 1, row: 1 },
    { id: "account", title: "Create account", description: "Collect the minimum account details", type: "input", column: 2, row: 1 },
    { id: "verify", title: "Verify email", description: "Confirm the customer can access their inbox", type: "process", column: 3, row: 1 },
    { id: "workspace", title: "Set up workspace", description: "Choose a name and initial preferences", type: "process", column: 4, row: 1 },
    { id: "invite-choice", title: "Invite teammates?", description: "Let the customer decide for now", type: "decision", column: 5, row: 1 },
    { id: "invite", title: "Invite teammates", description: "Add colleagues by email", type: "input", column: 6, row: 0 },
    { id: "skip", title: "Skip invitations", description: "Continue without adding teammates", type: "process", column: 6, row: 2 },
    { id: "dashboard", title: "Open dashboard", description: "Show the customer their ready workspace", type: "process", column: 7, row: 1 },
    { id: "complete", title: "Onboarding complete", description: "Customer can begin using the product", type: "end", column: 8, row: 1 },
  ],
  edges: [
    { source: "start", target: "welcome", label: "" },
    { source: "welcome", target: "account", label: "" },
    { source: "account", target: "verify", label: "" },
    { source: "verify", target: "workspace", label: "" },
    { source: "workspace", target: "invite-choice", label: "" },
    { source: "invite-choice", target: "invite", label: "Yes" },
    { source: "invite-choice", target: "skip", label: "No" },
    { source: "invite", target: "dashboard", label: "" },
    { source: "skip", target: "dashboard", label: "" },
    { source: "dashboard", target: "complete", label: "" },
  ],
};

const iconChoices = [
  { id: "brain", label: "Idea" },
  { id: "user", label: "Person" },
  { id: "users", label: "People" },
  { id: "layers", label: "Platform" },
  { id: "bank", label: "Organization" },
  { id: "store", label: "Folder" },
  { id: "gear", label: "Process" },
  { id: "chart", label: "Growth" },
  { id: "calendar", label: "Date" },
  { id: "flag", label: "Milestone" },
  { id: "rocket", label: "Launch" },
  { id: "globe", label: "Global" },
  { id: "chat", label: "Message" },
  { id: "file", label: "Document" },
  { id: "database", label: "Database" },
  { id: "sparkle", label: "Concept" },
  { id: "check", label: "Outcome" },
  { id: "home", label: "Home" },
  { id: "briefcase", label: "Work" },
  { id: "academic", label: "Learning" },
  { id: "heart", label: "Health" },
  { id: "star", label: "Favorite" },
  { id: "bolt", label: "Energy" },
  { id: "code", label: "Development" },
  { id: "bug", label: "Bug" },
  { id: "cloud", label: "Cloud" },
  { id: "shield", label: "Security" },
  { id: "key", label: "Access" },
  { id: "dollar", label: "Finance" },
  { id: "cart", label: "Shopping" },
  { id: "truck", label: "Delivery" },
  { id: "pin", label: "Location" },
  { id: "megaphone", label: "Marketing" },
  { id: "mail", label: "Email" },
  { id: "phone", label: "Call" },
  { id: "camera", label: "Photo" },
  { id: "music", label: "Music" },
  { id: "tag", label: "Category" },
  { id: "wrench", label: "Tools" },
];

const iconKeywordRules = [
  ["bug issue error fix defect", "bug"], ["code develop software api app website", "code"], ["school learn study course education", "academic"],
  ["money finance budget revenue price payment", "dollar"], ["shop cart purchase order product", "cart"], ["ship delivery logistics transport", "truck"],
  ["security secure privacy protect", "shield"], ["password key access login", "key"], ["email mail newsletter", "mail"],
  ["call phone contact", "phone"], ["photo image camera", "camera"], ["music audio song", "music"],
  ["home house", "home"], ["work job business career", "briefcase"], ["health wellness love heart", "heart"],
  ["location place map address", "pin"], ["market campaign announce promote", "megaphone"], ["cloud server hosting", "cloud"],
  ["goal milestone target flag", "flag"], ["launch rocket start", "rocket"], ["calendar date meeting schedule event", "calendar"],
  ["data database storage", "database"], ["growth analytics chart metric report", "chart"], ["team people audience group", "users"],
  ["person user customer profile", "user"], ["message chat conversation comment", "chat"], ["document file note brief", "file"],
  ["process workflow system settings", "gear"], ["global world international", "globe"], ["idea insight concept brainstorm", "brain"],
  ["complete done success result outcome", "check"], ["tool repair build", "wrench"], ["energy fast urgent lightning", "bolt"],
];

function recommendedIconFor(text) {
  const normalized = String(text || "").toLowerCase();
  const words = new Set(normalized.split(/[^a-z0-9]+/).filter(Boolean));
  const match = iconKeywordRules.find(([keywords]) => keywords.split(" ").some((keyword) => words.has(keyword)));
  return match?.[1] || "brain";
}

function toneForNode(node) {
  if (node?.customColor && /^#[0-9a-f]{6}$/i.test(node.customColor)) {
    return { accent: node.customColor, soft: `${node.customColor}18` };
  }
  return palette[node?.color] || palette.violet;
}

function accessibleShapeColors(background) {
  const hex = /^#[0-9a-f]{6}$/i.test(background || "") ? background : "#8b6ff3";
  const rgb = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const luminance = rgb.map((value) => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
  const useLightText = (1.05 / (luminance + .05)) >= ((luminance + .05) / .05);
  return useLightText
    ? { text: "#ffffff", muted: "#ffffff" }
    : { text: "#000000", muted: "#000000" };
}

function fittedTextDimensions(label, fontSize = 24) {
  const value = String(label || "Text");
  const width = Math.min(640, Math.max(112, Math.max(...value.split("\n").map((line) => line.length), 1) * fontSize * .56 + 28));
  const charsPerLine = Math.max(6, Math.floor((width - 32) / (fontSize * .54)));
  const lineCount = value.split("\n").reduce((count, line) => count + Math.max(1, Math.ceil(line.length / charsPerLine)), 0);
  return { width, height: Math.max(54, Math.ceil(lineCount * fontSize * 1.32 + 28)) };
}

function growTextDimensions(node, label) {
  const fontSize = node.fontSize || 24;
  if (node.textFit === "auto") return fittedTextDimensions(label, fontSize);
  const width = node.width || Math.min(420, Math.max(130, String(node.label || "Text").length * fontSize * .58 + 28));
  const charsPerLine = Math.max(6, Math.floor((width - 32) / (fontSize * .54)));
  const lineCount = String(label || "Text").split("\n").reduce((count, line) => count + Math.max(1, Math.ceil(line.length / charsPerLine)), 0);
  return { width, height: Math.max(node.height || 54, Math.ceil(lineCount * fontSize * 1.32 + 28)) };
}

function nodeDimensions(node) {
  if (node?.type === "icon") return { width: node.width || 64, height: node.height || node.width || 64 };
  if (node?.type === "basic-shape") return { width: node.width || 180, height: node.height || 120 };
  if (node?.type === "checklist") return { width: node.width || 320, height: node.height || 220 };
  if (node?.type === "code") return { width: node.width || 360, height: node.height || 220 };
  if (node?.type === "table") return { width: node.width || 520, height: node.height || 300 };
  if (node?.type === "document") return { width: node.width || 600, height: node.height || 440 };
  if (node?.type === "link") return { width: node.width || (node.linkDisplay === "embed" ? 560 : 300), height: node.height || (node.linkDisplay === "embed" ? 340 : 196) };
  if (node?.type === "image") {
    const width = node.width || 280;
    const cropRatios = { square: 1, "4:3": 4 / 3, "16:9": 16 / 9 };
    const aspectRatio = cropRatios[node.cropAspect] || node.aspectRatio || 1.55;
    return { width, height: Math.round(width / aspectRatio) };
  }
  if (node?.type === "arrow") return { width: node.width || 220, height: node.height || 44 };
  if (node?.type === "text") {
    const fontSize = node.fontSize || 24;
    if (node.textFit === "auto") return fittedTextDimensions(node.label, fontSize);
    const longestLine = Math.max(1, ...String(node.label || "Text").split("\n").map((line) => line.length));
    const width = node.width || Math.min(420, Math.max(130, longestLine * fontSize * .58 + 28));
    const charsPerLine = Math.max(8, Math.floor((width - 20) / (fontSize * .58)));
    const lineCount = String(node.label || "Text").split("\n").reduce((count, line) => count + Math.max(1, Math.ceil(line.length / charsPerLine)), 0);
    return { width, height: node.height || Math.max(52, lineCount * fontSize * 1.25 + 22) };
  }
  if (node?.shape === "decision") {
    const length = Math.max(String(node.label || "").length, String(node.subtitle || "").length);
    return { width: Math.min(300, Math.max(210, 180 + length * 3)), height: Math.min(190, Math.max(126, 110 + Math.ceil(length / 24) * 18)) };
  }
  if (node?.shape === "terminator") return { width: Math.min(320, Math.max(196, 150 + Math.max(String(node.label || "").length, String(node.subtitle || "").length) * 5)), height: 76 };
  if (node?.shape === "data") return { width: Math.min(320, Math.max(210, 160 + Math.max(String(node.label || "").length, String(node.subtitle || "").length) * 4.5)), height: 92 };
  if (node?.width || node?.height) return { width: node.width || NODE_SIZE.width, height: node.height || NODE_SIZE.height };
  const longest = Math.max(String(node?.label || "").length, String(node?.subtitle || "").length);
  const width = Math.min(320, Math.max(NODE_SIZE.width, 150 + Math.max(0, longest - 15) * 4.5));
  const copyWidth = width - 72;
  const titleLines = Math.max(1, Math.ceil(String(node?.label || "").length / Math.max(10, Math.floor(copyWidth / 7))));
  const subtitleLines = Math.max(1, Math.ceil(String(node?.subtitle || "").length / Math.max(12, Math.floor(copyWidth / 5.6))));
  return { width, height: Math.max(NODE_SIZE.height, 36 + titleLines * 17 + subtitleLines * 14) };
}

function isLineNode(node) {
  return node?.type === "arrow" || (node?.type === "basic-shape" && node.shapeKind === "line");
}

function lineStrokeColor(node) {
  return node?.outlineColor || toneForNode(node).accent || "#5367ef";
}

function lineEndpointShape(node, side) {
  const value = node?.[side === "start" ? "startShape" : "endShape"];
  if (value) return value;
  return side === "end" && node?.type === "arrow" ? "arrow" : "none";
}

function lineGeometry(node, size = nodeDimensions(node)) {
  const centerY = size.height / 2;
  const curve = Number(node?.curve) || 0;
  return {
    curve,
    path: curve ? `M 0 ${centerY} Q ${size.width / 2} ${centerY + curve} ${size.width} ${centerY}` : `M 0 ${centerY} L ${size.width} ${centerY}`,
    midpointY: centerY + curve / 2,
  };
}

function lineControlPoints(node) {
  const size = nodeDimensions(node);
  const radians = Number(node.rotation || 0) * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const centerX = node.x + size.width / 2;
  const centerY = node.y + size.height / 2;
  const transform = (x, y) => {
    const dx = x - size.width / 2;
    const dy = y - size.height / 2;
    return { x: centerX + dx * cos - dy * sin, y: centerY + dx * sin + dy * cos };
  };
  return {
    start: transform(0, size.height / 2),
    end: transform(size.width, size.height / 2),
    curve: transform(size.width / 2, size.height / 2 + (Number(node.curve) || 0) / 2),
  };
}

function lineVisualBounds(node) {
  const size = nodeDimensions(node);
  const points = Object.values(lineControlPoints(node));
  const padding = Math.max(10, (node.strokeWidth || 3) * 3);
  return {
    minX: Math.min(...points.map((point) => point.x)) - padding,
    minY: Math.min(...points.map((point) => point.y)) - padding,
    maxX: Math.max(...points.map((point) => point.x)) + padding,
    maxY: Math.max(...points.map((point) => point.y)) + padding,
  };
}

function nodeAllowsConnections(node) {
  if (!node) return false;
  if (["code", "table", "document", "checklist"].includes(node.type) || isLineNode(node)) return false;
  return true;
}

function nodeBounds(node) {
  const size = nodeDimensions(node);
  return { minX: node.x, minY: node.y, maxX: node.x + size.width, maxY: node.y + size.height };
}

function drawingBounds(drawing) {
  const points = drawing.points || [];
  if (!points.length) return null;
  const padding = Math.max(4, (drawing.width || 2.4) / 2);
  return {
    minX: Math.min(...points.map((point) => point.x)) - padding,
    minY: Math.min(...points.map((point) => point.y)) - padding,
    maxX: Math.max(...points.map((point) => point.x)) + padding,
    maxY: Math.max(...points.map((point) => point.y)) + padding,
  };
}

function rectIntersects(a, b) {
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY;
}

function selectedElementsBounds(nodes, drawings) {
  const boxes = [...nodes.map((node) => isLineNode(node) ? lineVisualBounds(node) : nodeBounds(node)), ...drawings.map(drawingBounds).filter(Boolean)];
  if (!boxes.length) return null;
  const minX = Math.min(...boxes.map((box) => box.minX));
  const minY = Math.min(...boxes.map((box) => box.minY));
  const maxX = Math.max(...boxes.map((box) => box.maxX));
  const maxY = Math.max(...boxes.map((box) => box.maxY));
  return { x: minX, y: minY, width: Math.max(1, maxX - minX), height: Math.max(1, maxY - minY) };
}

function rgbToHsl(red, green, blue) {
  const r = red / 255, g = green / 255, b = blue / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  if (max === min) return { hue: 0, saturation: 0, lightness };
  const delta = max - min;
  const saturation = lightness > .5 ? delta / (2 - max - min) : delta / (max + min);
  const hue = (max === r ? (g - b) / delta + (g < b ? 6 : 0) : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4) * 60;
  return { hue, saturation, lightness };
}

function sampleImageVisualColour(source) {
  if (!source) return Promise.resolve(null);
  return new Promise((resolve) => {
    const image = new Image();
    const finish = (value) => { window.clearTimeout(timer); resolve(value); };
    const timer = window.setTimeout(() => finish(null), 4000);
    image.crossOrigin = "anonymous";
    image.referrerPolicy = "no-referrer";
    image.onload = () => {
      try {
        const canvas = window.document.createElement("canvas");
        canvas.width = 32;
        canvas.height = 32;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(image, 0, 0, 32, 32);
        const pixels = context.getImageData(0, 0, 32, 32).data;
        const bins = Array.from({ length: 13 }, () => ({ red: 0, green: 0, blue: 0, weight: 0 }));
        for (let index = 0; index < pixels.length; index += 4) {
          const alpha = pixels[index + 3];
          if (alpha < 96) continue;
          const red = pixels[index], green = pixels[index + 1], blue = pixels[index + 2];
          if (red > 244 && green > 244 && blue > 244) continue;
          const hsl = rgbToHsl(red, green, blue);
          const bin = hsl.saturation < .12 ? 12 : Math.min(11, Math.floor(hsl.hue / 30));
          const weight = (alpha / 255) * (.2 + hsl.saturation);
          bins[bin].red += red * weight;
          bins[bin].green += green * weight;
          bins[bin].blue += blue * weight;
          bins[bin].weight += weight;
        }
        const dominant = bins.reduce((best, bin) => bin.weight > best.weight ? bin : best, bins[12]);
        if (!dominant.weight) { finish(null); return; }
        const red = Math.round(dominant.red / dominant.weight);
        const green = Math.round(dominant.green / dominant.weight);
        const blue = Math.round(dominant.blue / dominant.weight);
        finish({ ...rgbToHsl(red, green, blue), hex: `#${[red, green, blue].map((value) => value.toString(16).padStart(2, "0")).join("")}` });
      } catch { finish(null); }
    };
    image.onerror = () => finish(null);
    image.src = source;
  });
}

async function mapWithConcurrency(items, limit, mapper) {
  const results = new Array(items.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await mapper(items[index], index);
    }
  }));
  return results;
}

function normaliseLinkUrl(value) {
  const input = String(value || "").trim();
  if (!input) return null;
  if (!/^https?:\/\//i.test(input) && !input.includes(".")) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

function mediaPreviewForUrl(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    let youtubeId = null;
    if (host === "youtu.be") youtubeId = url.pathname.split("/").filter(Boolean)[0];
    if (host.endsWith("youtube.com")) youtubeId = url.searchParams.get("v") || url.pathname.match(/\/(?:shorts|embed)\/([^/?#]+)/)?.[1];
    if (youtubeId) return {
      mediaKind: "youtube",
      thumbnail: `${APP_BASE}api/index.php?action=youtube-thumbnail&id=${encodeURIComponent(youtubeId)}`,
      thumbnailFallbacks: [`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`, `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`],
      thumbnailKind: "preview",
    };
    if (host.endsWith("instagram.com")) {
      const match = url.pathname.match(/\/(p|reel|tv)\/([^/?#]+)/);
      if (match) return { mediaKind: match[1] === "reel" ? "instagram-reel" : "instagram", embedUrl: `https://www.instagram.com/${match[1]}/${match[2]}/embed/`, thumbnailKind: "embed" };
    }
  } catch { /* The URL was already validated by normaliseLinkUrl. */ }
  return {};
}

function edgeGeometry(edge, source, target, offsetX = 0, offsetY = 0) {
  const sourceSize = nodeDimensions(source), targetSize = nodeDimensions(target);
  const sourcePort = edge.sourcePort || "auto";
  const targetPort = edge.targetPort || "auto";
  const goesRight = target.x >= source.x;
  let sx, sy;
  if (sourcePort === "top") { sx = source.x + sourceSize.width / 2; sy = source.y; }
  else if (sourcePort === "bottom") { sx = source.x + sourceSize.width / 2; sy = source.y + sourceSize.height; }
  else if (sourcePort === "left") { sx = source.x; sy = source.y + sourceSize.height / 2; }
  else if (sourcePort === "right") { sx = source.x + sourceSize.width; sy = source.y + sourceSize.height / 2; }
  else { sx = goesRight ? source.x + sourceSize.width : source.x; sy = source.y + sourceSize.height / 2; }

  let tx, ty;
  if (targetPort === "top") { tx = target.x + targetSize.width / 2; ty = target.y; }
  else if (targetPort === "bottom") { tx = target.x + targetSize.width / 2; ty = target.y + targetSize.height; }
  else if (targetPort === "left") { tx = target.x; ty = target.y + targetSize.height / 2; }
  else if (targetPort === "right") { tx = target.x + targetSize.width; ty = target.y + targetSize.height / 2; }
  else if (target.shape === "decision") { tx = target.x + targetSize.width / 2; ty = target.y; }
  else if (sourcePort === "bottom" && target.y >= source.y) { tx = target.x + targetSize.width / 2; ty = target.y; }
  else { tx = goesRight ? target.x : target.x + targetSize.width; ty = target.y + targetSize.height / 2; }

  sx -= offsetX; sy -= offsetY; tx -= offsetX; ty -= offsetY;
  const verticalLayout = edge.bendAxis === "y" || (!edge.bendAxis && (sourcePort === "bottom" || sourcePort === "top" || (sourcePort === "auto" && (targetPort === "bottom" || targetPort === "top"))));
  const orthogonal = edge.routing === "orthogonal" || source.shape || target.shape || edge.bendAxis;
  if (orthogonal) {
    if (verticalLayout) {
      const midY = Number.isFinite(edge.bendY) ? edge.bendY - offsetY : sy + (ty - sy) / 2;
      return { path: `M ${sx} ${sy} L ${sx} ${midY} L ${tx} ${midY} L ${tx} ${ty}`, labelX: sx === tx ? sx + 22 : (sx + tx) / 2, labelY: midY - 8, startX: sx, startY: sy, endX: tx, endY: ty, bendAxis: "y", bendHandleX: (sx + tx) / 2, bendHandleY: midY };
    }
    const midX = Number.isFinite(edge.bendX) ? edge.bendX - offsetX : sx + (tx - sx) / 2;
    return { path: `M ${sx} ${sy} L ${midX} ${sy} L ${midX} ${ty} L ${tx} ${ty}`, labelX: midX, labelY: (sy + ty) / 2 - 8, startX: sx, startY: sy, endX: tx, endY: ty, bendAxis: "x", bendHandleX: midX, bendHandleY: (sy + ty) / 2 };
  }
  const direction = goesRight ? 1 : -1;
  const bend = Math.max(70, Math.abs(tx - sx) * .48);
  return { path: `M ${sx} ${sy} C ${sx + bend * direction} ${sy}, ${tx - bend * direction} ${ty}, ${tx} ${ty}`, labelX: (sx + tx) / 2, labelY: (sy + ty) / 2 - 10, startX: sx, startY: sy, endX: tx, endY: ty, bendAxis: "x", bendHandleX: (sx + tx) / 2, bendHandleY: (sy + ty) / 2 };
}

function reconnectPreviewPath(edge, source, target, side, point) {
  const geometry = edgeGeometry(edge, source, target);
  const fixed = side === "target" ? { x: geometry.startX, y: geometry.startY } : { x: geometry.endX, y: geometry.endY };
  const start = side === "target" ? fixed : point;
  const end = side === "target" ? point : fixed;
  const direction = end.x >= start.x ? 1 : -1;
  const bend = Math.max(60, Math.abs(end.x - start.x) * .45);
  return `M ${start.x} ${start.y} C ${start.x + bend * direction} ${start.y}, ${end.x - bend * direction} ${end.y}, ${end.x} ${end.y}`;
}

function connectionPreviewPath(source, sourcePort, point) {
  const size = nodeDimensions(source);
  const port = sourcePort || "auto";
  const goesRight = point.x >= source.x + size.width / 2;
  let x = source.x + (goesRight ? size.width : 0);
  let y = source.y + size.height / 2;
  if (port === "left") x = source.x;
  if (port === "right") x = source.x + size.width;
  if (port === "bottom") { x = source.x + size.width / 2; y = source.y + size.height; }
  if (port === "top") { x = source.x + size.width / 2; y = source.y; }
  if (port === "bottom" || port === "top") {
    const bend = Math.max(44, Math.abs(point.y - y) * .45);
    return `M ${x} ${y} C ${x} ${y + bend}, ${point.x} ${point.y - bend}, ${point.x} ${point.y}`;
  }
  const bend = Math.max(54, Math.abs(point.x - x) * .45);
  const direction = port === "left" ? -1 : port === "right" ? 1 : (goesRight ? 1 : -1);
  return `M ${x} ${y} C ${x + bend * direction} ${y}, ${point.x - bend * direction} ${point.y}, ${point.x} ${point.y}`;
}

function drawingPath(points = []) {
  if (!points.length) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y} L ${points[0].x + .1} ${points[0].y + .1}`;
  if (points.length === 2) return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length - 1; index += 1) {
    const midpoint = { x: (points[index].x + points[index + 1].x) / 2, y: (points[index].y + points[index + 1].y) / 2 };
    path += ` Q ${points[index].x} ${points[index].y} ${midpoint.x} ${midpoint.y}`;
  }
  const last = points[points.length - 1];
  return `${path} L ${last.x} ${last.y}`;
}

function svgPathFromStroke(points = []) {
  if (points.length < 3) return "";
  const average = (a, b) => (a + b) / 2;
  let path = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)} Q ${points[1][0].toFixed(2)} ${points[1][1].toFixed(2)} ${average(points[1][0], points[2][0]).toFixed(2)} ${average(points[1][1], points[2][1]).toFixed(2)} T`;
  for (let index = 2; index < points.length - 1; index += 1) {
    path += ` ${average(points[index][0], points[index + 1][0]).toFixed(2)} ${average(points[index][1], points[index + 1][1]).toFixed(2)}`;
  }
  return `${path} Z`;
}

function perfectDrawingPath(drawing, offsetX = 0, offsetY = 0) {
  const input = (drawing?.points || []).map((point) => [point.x - offsetX, point.y - offsetY, point.pressure ?? .5]);
  if (input.length < 2) return "";
  const isHighlighter = drawing.mode === "highlighter";
  return svgPathFromStroke(getStroke(input, {
    size: drawing.width || 2.4,
    thinning: 0,
    smoothing: .5,
    streamline: drawing.streamline ?? .65,
    simulatePressure: false,
    last: true,
    start: { cap: !isHighlighter },
    end: { cap: !isHighlighter },
  }));
}

function rangeFillStyle(value, min, max) {
  const pct = ((value - min) / (max - min)) * 100;
  return { backgroundImage: "linear-gradient(var(--primary), var(--primary))", backgroundSize: `${pct}% 100%` };
}

function snapDrawingPoint(start, point) {
  const dx = point.x - start.x, dy = point.y - start.y;
  const distance = Math.hypot(dx, dy);
  const increment = Math.PI / 12;
  const angle = Math.round(Math.atan2(dy, dx) / increment) * increment;
  return { x: start.x + Math.cos(angle) * distance, y: start.y + Math.sin(angle) * distance };
}

function edgeEndpoint(edge, side) {
  if (edge.endpointStyle === "circle") return "circle";
  if (side === "start") return edge.startShape || "none";
  return edge.endShape || "arrow";
}

function readImageFile(file, { metadataOnly = false } = {}) {
  return new Promise((resolve, reject) => {
    const source = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      if (metadataOnly) {
        URL.revokeObjectURL(source);
        resolve({ dataUrl: null, aspectRatio: image.naturalWidth / image.naturalHeight || 1, mimeType: file.type, isGif: file.type === "image/gif", isSvg: file.type === "image/svg+xml" });
        return;
      }
      if (file.type === "image/gif") {
        const reader = new FileReader();
        reader.onload = () => {
          URL.revokeObjectURL(source);
          resolve({ dataUrl: reader.result, aspectRatio: image.naturalWidth / image.naturalHeight || 1, mimeType: file.type, isGif: true });
        };
        reader.onerror = () => { URL.revokeObjectURL(source); reject(new Error("Unable to read GIF")); };
        reader.readAsDataURL(file);
        return;
      }
      if (file.type === "image/svg+xml") {
        const reader = new FileReader();
        reader.onload = () => {
          URL.revokeObjectURL(source);
          resolve({ dataUrl: reader.result, aspectRatio: image.naturalWidth / image.naturalHeight || 1, mimeType: file.type, isSvg: true });
        };
        reader.onerror = () => { URL.revokeObjectURL(source); reject(new Error("Unable to read SVG")); };
        reader.readAsDataURL(file);
        return;
      }
      const maxDimension = 1400;
      const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
      const width = Math.max(1, Math.round(image.naturalWidth * scale));
      const height = Math.max(1, Math.round(image.naturalHeight * scale));
      const canvas = window.document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, width, height);
      URL.revokeObjectURL(source);
      const outputType = file.type === "image/png" ? "image/png" : file.type === "image/webp" ? "image/webp" : "image/jpeg";
      resolve({ dataUrl: canvas.toDataURL(outputType, .9), aspectRatio: width / height, mimeType: outputType, isSvg: false });
    };
    image.onerror = () => { URL.revokeObjectURL(source); reject(new Error("Unable to read image")); };
    image.src = source;
  });
}

const nowLabel = () => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date());
const taskDueDateFormatter = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });
const formatTaskDueDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return "";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? "" : taskDueDateFormatter.format(date);
};
const todayDateKey = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
};
const localDateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
function hexToHsv(hex) {
  const value = String(hex || "#000000").replace("#", "");
  const red = parseInt(value.slice(0, 2), 16) / 255;
  const green = parseInt(value.slice(2, 4), 16) / 255;
  const blue = parseInt(value.slice(4, 6), 16) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;
  if (delta) {
    if (max === red) hue = 60 * (((green - blue) / delta) % 6);
    else if (max === green) hue = 60 * ((blue - red) / delta + 2);
    else hue = 60 * ((red - green) / delta + 4);
  }
  return { hue: (hue + 360) % 360, saturation: max ? delta / max : 0, value: max };
}
function hsvToHex(hue, saturation, value) {
  const chroma = value * saturation;
  const section = (hue / 60) % 2 - 1;
  const secondary = chroma * (1 - Math.abs(section));
  const match = value - chroma;
  const channels = hue < 60 ? [chroma, secondary, 0] : hue < 120 ? [secondary, chroma, 0] : hue < 180 ? [0, chroma, secondary] : hue < 240 ? [0, secondary, chroma] : hue < 300 ? [secondary, 0, chroma] : [chroma, 0, secondary];
  return `#${channels.map((channel) => Math.round((channel + match) * 255).toString(16).padStart(2, "0")).join("")}`;
}
const uid = (prefix = "id") => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "untitled-canvas";
const documentSlug = (title, id) => `${slugify(title)}-${String(id || "canvas").slice(-4)}`;

function processTemplate() {
  return {
    nodes: [
      { id: "customer", x: 70, y: 210, label: "Customer", subtitle: "Starts a payment", icon: "user", color: "blue" },
      { id: "platform", x: 350, y: 210, label: "Platform", subtitle: "Routes the request", icon: "layers", color: "aqua" },
      { id: "account", x: 650, y: 90, label: "Connected account", subtitle: "Receives payout", icon: "store", color: "blue" },
      { id: "financial", x: 940, y: 90, label: "Financial account", subtitle: "Settlement", icon: "bank", color: "amber" },
      { id: "cardholder", x: 650, y: 330, label: "Cardholder", subtitle: "Issuing balance", icon: "user", color: "violet" },
      { id: "external", x: 940, y: 330, label: "External account", subtitle: "Third party", icon: "bank", color: "slate" },
    ],
    edges: [
      { id: "e1", source: "customer", target: "platform", label: "Payins" },
      { id: "e2", source: "platform", target: "account", label: "Transfers" },
      { id: "e3", source: "account", target: "financial", label: "Payouts" },
      { id: "e4", source: "platform", target: "cardholder", label: "Issuing" },
      { id: "e5", source: "cardholder", target: "external", label: "Outbound payment" },
    ],
  };
}

function mindMapTemplate() {
  return {
    nodes: [
      { id: "root", x: 500, y: 260, label: "Big idea", subtitle: "Start exploring", icon: "brain", color: "violet" },
      { id: "research", x: 190, y: 100, label: "Research", subtitle: "Questions & insights", icon: "list", color: "blue" },
      { id: "audience", x: 190, y: 420, label: "Audience", subtitle: "People & needs", icon: "users", color: "aqua" },
      { id: "concepts", x: 820, y: 100, label: "Concepts", subtitle: "Possible directions", icon: "sparkle", color: "amber" },
      { id: "actions", x: 820, y: 420, label: "Next steps", subtitle: "Turn ideas into action", icon: "check", color: "violet" },
    ],
    edges: [
      { id: "m1", source: "root", target: "research", label: "Explore" },
      { id: "m2", source: "root", target: "audience", label: "Understand" },
      { id: "m3", source: "root", target: "concepts", label: "Imagine" },
      { id: "m4", source: "root", target: "actions", label: "Plan" },
    ],
  };
}

const blankTemplate = () => ({
  nodes: [{ id: "start", x: 470, y: 260, label: "Start here", subtitle: "Double-click to edit", icon: "brain", color: "violet" }],
  edges: [],
});

const templateCatalog = [
  { id: "process", title: "Process", description: "Map a workflow from start to finish", icon: "Workflow" },
  { id: "mind", title: "Mind Map", description: "Explore one idea through connected branches", icon: "Network" },
  { id: "sitemap", title: "Site Map", description: "Plan pages and information hierarchy", icon: "PanelsTopLeft" },
];

function cardGridTemplate(columns) {
  const nodes = [];
  columns.forEach((column, columnIndex) => {
    nodes.push({ id: `heading-${columnIndex}`, type: "text", x: 100 + columnIndex * 300, y: 90, width: 240, height: 54, label: column.title, fontSize: 24, textFit: "free", color: column.color || "violet" });
    column.items.forEach((label, rowIndex) => nodes.push({ id: `card-${columnIndex}-${rowIndex}`, x: 100 + columnIndex * 300, y: 175 + rowIndex * 120, label, subtitle: "Add details", icon: "lightbulb", color: column.color || "violet" }));
  });
  return { nodes, edges: [] };
}

function templateGraph(template) {
  if (template === "mind") return mindMapTemplate();
  if (template === "process") return processTemplate();
  if (template === "journey") return cardGridTemplate([
    { title: "Discover", color: "blue", items: ["Customer goal", "Touchpoint"] },
    { title: "Consider", color: "aqua", items: ["Questions", "Pain points"] },
    { title: "Choose", color: "violet", items: ["Decision", "Opportunity"] },
  ]);
  if (template === "roadmap") return { nodes: [{ id: "outcome-roadmap", type: "table", x: 100, y: 90, width: 900, height: 390, label: "Outcome-based Product Roadmap", columnTones: ["slate", "aqua", "blue", "violet"], rows: [["Goal", "Now · 1–2 months", "Next · 3–6 months", "Later · 6+ months"], ["Grow daily active use", "Improve activation\nIncrease downloads", "Expand mobile usage\nImprove onboarding", "Sustain weekly habits"], ["Expand internationally", "Localize key flows", "Launch priority markets\nMeet compliance needs", "Grow native-language use"]] }], edges: [] };
  if (template === "agile-roadmap") return { nodes: [{ id: "agile-roadmap", type: "table", x: 70, y: 80, width: 980, height: 430, label: "Agile Roadmap", columnTones: ["slate", "aqua", "aqua", "aqua", "aqua", "aqua"], rows: [["Team", "Sprint 1.1", "Sprint 1.2", "Sprint 1.3", "Sprint 2.1", "Sprint 2.2"], ["Development", "Front-end prototype\nRepository deployment", "Environment setup\nBack-end engine", "Store review\nDemo staging", "Integrated prototype\nAnalytics engine", "Unit testing\nEngineering review"], ["Product", "MVP requirements", "Roadmap brief\nFeature requirements", "Pilot\nFeedback", "Launch\nCustomer testing", "Backlog sweep\nA/B release"], ["UX", "Wireframe", "Design templates", "Feature-level design", "UX audit", "High-level design"], ["QA", "Metrics", "QA", "Variance testing", "UAT", "PM testing"]] }], edges: [] };
  if (template === "visual-roadmap") return {
    nodes: [
      { id: "visual-title", type: "text", x: 90, y: 70, width: 520, height: 52, label: "Visual Product Roadmap", fontSize: 36, textFit: "free", color: "slate" },
      ...[
        ["launch", 90, "Website launch", "Q1 · Transfer web architecture", "map", "aqua"],
        ["debug", 360, "Debugging", "Q2–Q3 · Resolve priority issues", "gear", "blue"],
        ["content", 630, "New content flow", "Q4 · Create new workflows", "layers", "violet"],
        ["transfer", 900, "Transfer old content", "Q1–Q2 next year · Finalize migration", "list", "slate"],
      ].map(([id, x, label, subtitle, icon, color]) => ({ id, x, y: 255, label, subtitle, icon, color })),
    ],
    edges: [{ id: "vr-1", source: "launch", target: "debug", label: "" }, { id: "vr-2", source: "debug", target: "content", label: "" }, { id: "vr-3", source: "content", target: "transfer", label: "" }],
  };
  if (template === "gantt") return { nodes: [{ id: "gantt-table", type: "table", x: 120, y: 100, width: 820, height: 360, label: "Month Gantt Chart", columnTones: ["slate", "blue", "blue", "blue", "blue"], rows: [["Task", "Week 1", "Week 2", "Week 3", "Week 4"], ["Research", "●", "●", "", ""], ["Design", "", "●", "●", ""], ["Build", "", "", "●", "●"], ["Launch", "", "", "", "●"]] }], edges: [] };
  if (template === "sitemap") return {
    nodes: [{ id: "home", x: 450, y: 70, label: "Home", subtitle: "Primary entry", icon: "home", color: "violet" }, ...["Products", "About", "Resources", "Contact"].map((label, index) => ({ id: `page-${index}`, x: 80 + index * 260, y: 260, label, subtitle: "Top-level page", icon: "list", color: index % 2 ? "aqua" : "blue" }))],
    edges: [0, 1, 2, 3].map((index) => ({ id: `site-edge-${index}`, source: "home", target: `page-${index}`, label: "" })),
  };
  if (template === "retro") return cardGridTemplate([
    { title: "Loved", color: "aqua", items: ["What worked?", "Celebrate a win"] },
    { title: "Learned", color: "blue", items: ["New insight", "Surprise"] },
    { title: "Longed for", color: "amber", items: ["What was missing?", "Try next"] },
  ]);
  if (template === "weekly") return cardGridTemplate([
    { title: "Updates", color: "blue", items: ["Shipped this week", "In progress"] },
    { title: "Feedback", color: "violet", items: ["Review together", "Decision needed"] },
    { title: "Next", color: "aqua", items: ["Upcoming work", "Owner & date"] },
  ]);
  if (template === "uml") {
    const participants = [["customer", 80, "Customer", "user", "amber"], ["frontend", 330, "Frontend", "code", "blue"], ["backend", 580, "Backend", "gear", "violet"], ["database", 830, "Database", "database", "aqua"], ["payments", 1080, "Payments", "bank", "slate"]];
    const nodes = participants.flatMap(([id, x, label, icon, color]) => [{ id, x, y: 70, label, subtitle: "Participant", icon, color }, { id: `${id}-line`, type: "basic-shape", shapeKind: "rectangle", x: x + 90, y: 175, width: 4, height: 720, fillColor: palette[color]?.accent || palette.slate.accent, outlineColor: "transparent", label: "" }]);
    const messages = [["Initiates purchase", 205, 105, 340], ["Request inventory check", 285, 355, 590], ["Query stock level", 365, 605, 840], ["Returns stock level", 430, 840, 605], ["Create payment intent", 520, 605, 1090], ["Payment intent created", 590, 1090, 605], ["Confirm payment", 680, 355, 1090], ["Payment confirmation", 750, 1090, 355], ["Update stock level", 830, 605, 840]];
    messages.forEach(([label, y, startX, endX], index) => { const left = Math.min(startX, endX); nodes.push({ id: `uml-arrow-${index}`, type: "arrow", x: left, y, width: Math.abs(endX - startX), height: 28, rotation: endX < startX ? 180 : 0, color: "slate", lineStyle: "solid", label: "" }, { id: `uml-label-${index}`, type: "text", x: left + Math.abs(endX - startX) / 2 - 90, y: y - 26, width: 180, height: 28, label, fontSize: 16, textFit: "free", textAlign: "center", color: "slate", textBackground: "#ffffff" }); });
    return { nodes, edges: [] };
  }
  return blankTemplate();
}

function parseCsv(text) {
  const rows = [[]];
  let value = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"' && quoted && text[index + 1] === '"') { value += '"'; index += 1; }
    else if (character === '"') quoted = !quoted;
    else if (character === "," && !quoted) { rows.at(-1).push(value); value = ""; }
    else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      rows.at(-1).push(value); value = ""; rows.push([]);
    } else value += character;
  }
  rows.at(-1).push(value);
  return rows.filter((row, index) => index < rows.length - 1 || row.some((cell) => cell !== ""));
}

function xmlText(fileMap, path) {
  const bytes = fileMap[path];
  return bytes ? new TextDecoder().decode(bytes) : "";
}

function parseXlsx(buffer) {
  const files = unzipSync(new Uint8Array(buffer));
  const parser = new DOMParser();
  const sharedDocument = parser.parseFromString(xmlText(files, "xl/sharedStrings.xml") || "<sst/>", "application/xml");
  const sharedStrings = [...sharedDocument.querySelectorAll("si")].map((item) => [...item.querySelectorAll("t")].map((node) => node.textContent || "").join(""));
  const workbook = parser.parseFromString(xmlText(files, "xl/workbook.xml"), "application/xml");
  const relationships = parser.parseFromString(xmlText(files, "xl/_rels/workbook.xml.rels"), "application/xml");
  const firstSheet = workbook.querySelector("sheet");
  if (!firstSheet) return [];
  const relationshipId = firstSheet.getAttribute("r:id") || firstSheet.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
  const relationship = [...relationships.querySelectorAll("Relationship")].find((item) => item.getAttribute("Id") === relationshipId);
  const target = relationship?.getAttribute("Target") || "worksheets/sheet1.xml";
  const sheetPath = target.startsWith("/") ? target.slice(1) : `xl/${target.replace(/^\.\//, "")}`;
  const sheet = parser.parseFromString(xmlText(files, sheetPath), "application/xml");
  const rows = [];
  [...sheet.querySelectorAll("row")].forEach((rowElement) => {
    const row = [];
    [...rowElement.querySelectorAll("c")].forEach((cell) => {
      const reference = cell.getAttribute("r") || "A1";
      const letters = reference.match(/[A-Z]+/)?.[0] || "A";
      const column = [...letters].reduce((total, letter) => total * 26 + letter.charCodeAt(0) - 64, 0) - 1;
      const type = cell.getAttribute("t");
      const raw = cell.querySelector("v")?.textContent || cell.querySelector("t")?.textContent || "";
      row[column] = type === "s" ? sharedStrings[Number(raw)] || "" : type === "b" ? (raw === "1" ? "TRUE" : "FALSE") : raw;
    });
    rows.push(Array.from({ length: row.length }, (_, index) => row[index] ?? ""));
  });
  return rows;
}

async function parseTabularFile(file) {
  if (!file) throw new Error("Choose a CSV or Excel file.");
  if (file.size > 20 * 1024 * 1024) throw new Error("Spreadsheet files are limited to 20 MB.");
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (!["csv", "xlsx"].includes(extension)) throw new Error("Choose a .csv or modern Excel .xlsx file.");
  const rows = extension === "csv" ? parseCsv((await file.text()).replace(/^\uFEFF/, "")) : parseXlsx(await file.arrayBuffer());
  if (!rows.length) throw new Error("This spreadsheet does not contain any visible rows.");
  return rows.slice(0, 500).map((row) => row.slice(0, 50).map((cell) => String(cell ?? "")));
}

function parseDocxText(buffer) {
  const files = unzipSync(new Uint8Array(buffer));
  const source = xmlText(files, "word/document.xml");
  if (!source) throw new Error("This Word document does not contain readable content.");
  const documentXml = new DOMParser().parseFromString(source, "application/xml");
  const paragraphs = [...documentXml.getElementsByTagNameNS("*", "p")].map((paragraph) => [...paragraph.getElementsByTagNameNS("*", "t")].map((item) => item.textContent || "").join("").trim()).filter(Boolean);
  return paragraphs.join("\n\n").slice(0, 100000);
}

function pageContent(source = {}) {
  return {
    nodes: Array.isArray(source.nodes) ? source.nodes.map((node) => {
      if (node?.type !== "link" || !node.linkUrl) return node;
      const mediaPreview = mediaPreviewForUrl(node.linkUrl);
      return mediaPreview.mediaKind === "youtube" ? { ...node, ...mediaPreview } : node;
    }) : [],
    edges: Array.isArray(source.edges) ? source.edges : [],
    drawings: Array.isArray(source.drawings) ? source.drawings : [],
    annotations: Array.isArray(source.annotations) ? source.annotations : [],
  };
}

function normalisePagedDocument(source) {
  const document = source || {};
  const existingPages = Array.isArray(document.pages) && document.pages.length
    ? document.pages.map((page, index) => ({ id: page.id || uid("page"), name: String(page.name || `Page ${index + 1}`), ...pageContent(page) }))
    : [{ id: "page-1", name: "Page 1", ...pageContent(document) }];
  const activePageId = existingPages.some((page) => page.id === document.activePageId) ? document.activePageId : existingPages[0].id;
  const activePage = existingPages.find((page) => page.id === activePageId) || existingPages[0];
  return { ...document, pages: existingPages, activePageId, ...pageContent(activePage) };
}

function syncActivePage(document) {
  if (!document?.activePageId || !Array.isArray(document.pages)) return document;
  const content = pageContent(document);
  return { ...document, pages: document.pages.map((page) => page.id === document.activePageId ? { ...page, ...content } : page) };
}

function activatePage(document, pageId) {
  const synced = syncActivePage(document);
  const page = synced.pages.find((item) => item.id === pageId);
  return page ? { ...synced, activePageId: page.id, ...pageContent(page) } : synced;
}

async function parseMyMindFile(file) {
  if (!file) throw new Error("Choose a MyMind canvas file.");
  if (file.size > 50 * 1024 * 1024) throw new Error("This canvas file is larger than the 50 MB import limit.");
  let payload;
  try { payload = JSON.parse(await file.text()); }
  catch { throw new Error("MyMind could not read this file. It may be damaged or incomplete."); }
  if (payload?.type !== "mymind-canvas" || payload.version !== 1 || !payload.document) throw new Error("This is not a valid .mymind canvas file.");
  const imported = normalisePagedDocument(payload.document);
  const nodeCount = (imported.pages || []).reduce((sum, page) => sum + (page.nodes?.length || 0), 0);
  const drawingCount = (imported.pages || []).reduce((sum, page) => sum + (page.drawings?.length || 0), 0);
  const drawingPointCount = (imported.pages || []).reduce((sum, page) => sum + (page.drawings || []).reduce((points, drawing) => points + (drawing.points?.length || 0), 0), 0);
  if (nodeCount > 50000 || drawingPointCount > 2000000) throw new Error("This canvas exceeds MyMind’s safe import limits.");
  return { imported, itemCount: nodeCount + drawingCount };
}

function seedDocuments() {
  const process = processTemplate();
  const mind = mindMapTemplate();
  return [
    { id: "sample-flow", title: "Payment flow", slug: "payment-flow", shared: true, updatedAt: new Date().toISOString(), ...process },
    { id: "sample-mind", title: "Launch mind map", slug: "launch-mind-map", shared: false, updatedAt: new Date(Date.now() - 86400000).toISOString(), ...mind },
  ];
}

function documentMetadata(document) {
  return {
    id: document.id,
    title: document.title,
    slug: document.slug,
    shared: Boolean(document.shared),
    guestEditable: Boolean(document.guestEditable),
    workspaceType: document.workspaceType || null,
    folderId: document.folderId || null,
    updatedAt: document.updatedAt,
    revision: Number(document.revision || 0),
  };
}

function readLocalDocumentMetadata() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_METADATA_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch { return []; }
}

function writeLocalDocumentMetadata(documents) {
  try {
    localStorage.setItem(STORAGE_METADATA_KEY, JSON.stringify(documents.map(documentMetadata)));
    return true;
  } catch { return false; }
}

function openDocumentCache() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") { reject(new Error("IndexedDB unavailable")); return; }
    const request = indexedDB.open(DOCUMENT_CACHE_DB, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(DOCUMENT_CACHE_STORE)) {
        request.result.createObjectStore(DOCUMENT_CACHE_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open canvas cache"));
  });
}

async function readLocalDocument(id) {
  try {
    const database = await openDocumentCache();
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(DOCUMENT_CACHE_STORE, "readonly");
      const request = transaction.objectStore(DOCUMENT_CACHE_STORE).get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Could not read canvas cache"));
      transaction.oncomplete = () => database.close();
    });
  } catch { return null; }
}

async function writeLocalDocument(document) {
  const metadata = readLocalDocumentMetadata();
  const nextMetadata = metadata.some((item) => item.id === document.id)
    ? metadata.map((item) => item.id === document.id ? documentMetadata(document) : item)
    : [documentMetadata(document), ...metadata];
  writeLocalDocumentMetadata(nextMetadata);
  try {
    const database = await openDocumentCache();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(DOCUMENT_CACHE_STORE, "readwrite");
      transaction.objectStore(DOCUMENT_CACHE_STORE).put(document);
      transaction.oncomplete = () => { database.close(); resolve(); };
      transaction.onerror = () => reject(transaction.error || new Error("Could not cache canvas"));
    });
    localStorage.removeItem(`${STORAGE_DOCUMENT_PREFIX}${document.id}`);
    return true;
  } catch {
    return false;
  }
}

const pendingLocalDocumentWrites = new Map();

function flushScheduledLocalDocument(id) {
  const entry = pendingLocalDocumentWrites.get(id);
  if (!entry || entry.writing) return;
  window.clearTimeout(entry.timer);
  entry.timer = null;
  entry.writing = true;
  const document = entry.document;
  const resolve = entry.resolve;
  entry.promise = null;
  entry.resolve = null;
  void writeLocalDocument(document).then(resolve).finally(() => {
    entry.writing = false;
    if (entry.promise) {
      entry.timer = window.setTimeout(() => flushScheduledLocalDocument(id), 0);
    } else {
      pendingLocalDocumentWrites.delete(id);
    }
  });
}

function scheduleLocalDocumentWrite(document, delay = 120) {
  if (!document?.id) return Promise.resolve(false);
  let entry = pendingLocalDocumentWrites.get(document.id);
  if (!entry) {
    entry = { document, timer: null, writing: false, promise: null, resolve: null, startedAt: 0 };
    pendingLocalDocumentWrites.set(document.id, entry);
  }
  entry.document = document;
  if (!entry.promise) {
    entry.startedAt = performance.now();
    entry.promise = new Promise((resolve) => { entry.resolve = resolve; });
  }
  if (!entry.writing) {
    window.clearTimeout(entry.timer);
    const checkpointDelay = Math.max(0, 800 - (performance.now() - entry.startedAt));
    entry.timer = window.setTimeout(() => flushScheduledLocalDocument(document.id), Math.min(Math.max(0, delay), checkpointDelay));
  }
  return entry.promise;
}

async function removeLocalDocument(id) {
  try {
    localStorage.removeItem(`${STORAGE_DOCUMENT_PREFIX}${id}`);
    const index = JSON.parse(localStorage.getItem(STORAGE_INDEX_KEY) || "[]");
    if (Array.isArray(index)) localStorage.setItem(STORAGE_INDEX_KEY, JSON.stringify(index.filter((item) => item !== id)));
    const database = await openDocumentCache();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(DOCUMENT_CACHE_STORE, "readwrite");
      transaction.objectStore(DOCUMENT_CACHE_STORE).delete(id);
      transaction.oncomplete = () => { database.close(); resolve(); };
      transaction.onerror = () => reject(transaction.error || new Error("Could not remove cached canvas"));
    });
  } catch {
    // Server deletion remains authoritative when browser storage is unavailable.
  }
}

async function clearLocalWorkspace() {
  try {
    const index = JSON.parse(localStorage.getItem(STORAGE_INDEX_KEY) || "[]");
    if (Array.isArray(index)) index.forEach((id) => localStorage.removeItem(`${STORAGE_DOCUMENT_PREFIX}${id}`));
    localStorage.removeItem(STORAGE_INDEX_KEY);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_METADATA_KEY);
    localStorage.removeItem(FOLDERS_KEY);
    if (typeof indexedDB !== "undefined") {
      await new Promise((resolve) => {
        const request = indexedDB.deleteDatabase(DOCUMENT_CACHE_DB);
        request.onsuccess = request.onerror = request.onblocked = () => resolve();
      });
    }
  } catch {
    // The server session is still invalidated even if browser storage is unavailable.
  }
}

function readLocalFolders() {
  try { const stored = JSON.parse(localStorage.getItem(FOLDERS_KEY)); return Array.isArray(stored) ? stored : []; }
  catch { return []; }
}

function writeLocalFolders(folders) {
  try { localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders)); }
  catch { /* The server remains the primary persistence layer. */ }
}

async function encodedJsonRequest(body) {
  const json = JSON.stringify(body);
  if (json.length < 65536 || typeof CompressionStream === "undefined") {
    return { body: json, headers: { "Content-Type": "application/json" } };
  }
  try {
    const stream = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
    const compressed = await new Response(stream).blob();
    if (compressed.size < json.length * .92) {
      return { body: compressed, headers: { "Content-Type": "application/json", "Content-Encoding": "gzip" } };
    }
  } catch { /* Fall back to plain JSON when compression is unavailable. */ }
  return { body: json, headers: { "Content-Type": "application/json" } };
}

async function apiRequest(action, body, { onProgress, signal } = {}) {
  onProgress?.(8);
  const encoded = body ? await encodedJsonRequest(body) : null;
  const response = await fetch(`${APP_BASE}api/index.php?action=${action}`, {
    method: body ? "POST" : "GET",
    cache: "no-store",
    headers: encoded?.headers,
    body: encoded?.body,
    signal,
  });
  onProgress?.(28);
  let payload = null;
  if (onProgress && response.body) {
    const reader = response.body.getReader();
    const expectedBytes = Number(response.headers.get("Content-Length") || 0);
    const decoder = new TextDecoder();
    const textChunks = [];
    let receivedBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      textChunks.push(decoder.decode(value, { stream: true }));
      receivedBytes += value.byteLength;
      const transferProgress = expectedBytes > 0
        ? Math.min(92, 28 + (receivedBytes / expectedBytes) * 64)
        : Math.min(88, 28 + Math.log2(receivedBytes / 16384 + 1) * 12);
      onProgress(Math.round(transferProgress));
    }
    textChunks.push(decoder.decode());
    const text = textChunks.join("");
    try { payload = text ? JSON.parse(text) : null; } catch { payload = null; }
    onProgress(96);
  } else {
    try { payload = await response.json(); } catch { payload = null; }
  }
  if (!response.ok) {
    const error = new Error(payload?.error || "API unavailable");
    error.status = response.status;
    error.payload = payload;
    throw error;
  }
  return payload;
}

async function fetchPrivateDocument(id, options = {}) {
  const metadataResult = await apiRequest(`document-meta&id=${encodeURIComponent(id)}`, undefined, {
    ...options,
    onProgress: options.onProgress ? (progress) => options.onProgress(Math.round(progress * .2)) : undefined,
  });
  const metadata = metadataResult?.document;
  if (!metadata) throw new Error("Canvas metadata unavailable");
  const cached = await readLocalDocument(id);
  if (cached && Number(cached.revision || 0) === Number(metadata.revision || 0)) {
    options.onProgress?.(98);
    return { ...cached, ...metadata };
  }
  const result = await apiRequest(`document&id=${encodeURIComponent(id)}`, undefined, {
    ...options,
    onProgress: options.onProgress ? (progress) => options.onProgress(Math.round(20 + progress * .78)) : undefined,
  });
  return result.document;
}

function pageSaveDocument(document) {
  const synced = syncActivePage(document);
  const activePage = synced.pages.find((page) => page.id === synced.activePageId) || synced.pages[0];
  return {
    id: synced.id,
    title: synced.title,
    slug: synced.slug,
    shared: synced.shared,
    workspaceType: synced.workspaceType || null,
    uxMapping: synced.uxMapping || null,
    guestEditable: synced.guestEditable,
    folderId: synced.folderId || null,
    activePageId: activePage.id,
    pages: synced.pages.map((page) => ({ id: page.id, name: page.name })),
    page: activePage,
    deletedAnnotationIds: synced.deletedAnnotationIds || [],
    deletedReplyIds: synced.deletedReplyIds || [],
  };
}

async function persistCanvasPage(document, { guest = false, slug = "", baseRevision = null } = {}) {
  const payload = { document: pageSaveDocument(document) };
  if (Number.isInteger(baseRevision)) payload.baseRevision = baseRevision;
  if (guest) payload.slug = slug;
  try {
    const result = await apiRequest("page-save", payload);
    return { status: "server", revision: Number(result.revision ?? baseRevision ?? 0) };
  } catch (error) {
    if (error.status !== 404) throw error;
    const fallback = guest
      ? await apiRequest("guest-save", { slug, document, ...(Number.isInteger(baseRevision) ? { baseRevision } : {}) })
      : await apiRequest("save", { document });
    return { status: "server", revision: Number(fallback.revision ?? baseRevision ?? 0) };
  }
}

function uploadMediaFile(file, onProgress, guestSlug = "") {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("file", file, file.name || `canvas-image-${Date.now()}`);
    if (guestSlug) form.append("slug", guestSlug);
    const request = new XMLHttpRequest();
    request.open("POST", `${APP_BASE}api/index.php?action=media-upload`);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.max(1, Math.min(99, Math.round(event.loaded / event.total * 100))));
    };
    request.onerror = () => reject(new Error("Media upload unavailable"));
    request.onload = () => {
      if (request.status < 200 || request.status >= 300) { reject(new Error("Media upload unavailable")); return; }
      try {
        const result = JSON.parse(request.responseText);
        if (!result.url) throw new Error("Media upload did not return a URL");
        onProgress?.(100);
        resolve(result.url);
      } catch (error) { reject(error); }
    };
    request.send(form);
  });
}

function routeFromPath() {
  const baseParts = APP_BASE.split("/").filter(Boolean);
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const parts = baseParts.every((part, index) => pathParts[index] === part) ? pathParts.slice(baseParts.length) : pathParts;
  const searchParams = new URLSearchParams(window.location.search);
  const embedMode = searchParams.get("embed") === "1";
  const pageId = String(searchParams.get("page") || "").slice(0, 96);
  if (parts[0] === "editor" && parts[1]) return { screen: "editor", id: parts[1], publicView: false, embedMode: false };
  if (parts[0] === "ux-mapping" && parts[1]) return { screen: "ux-mapping", id: parts[1], publicView: false, embedMode: false };
  if (parts[0]) return { screen: "editor", slug: parts[0], publicView: true, embedMode, pageId };
  return { screen: "dashboard", publicView: false, embedMode: false };
}

function navigate(path) {
  const relativePath = path.replace(/^\//, "");
  window.history.pushState({}, "", `${APP_BASE}${relativePath}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function useModalKeyboard(onClose, onPrimary) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
        return;
      }
      if (event.key === "Enter" && onPrimary && event.target instanceof Element && !event.target.closest("button") && event.target.tagName !== "TEXTAREA") {
        event.preventDefault();
        onPrimary();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onPrimary]);
}

function ThinkingOrb({ size = 28 }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    if (!context) return undefined;
    const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(size * pixelRatio);
    canvas.height = Math.round(size * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = Array.from({ length: 132 }, (_, index) => {
      const y = 1 - (index / 131) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = index * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
    });
    const draw = (seconds) => {
      context.clearRect(0, 0, size, size);
      const rotation = seconds * .46;
      const cosine = Math.cos(rotation);
      const sine = Math.sin(rotation);
      const pulse = 1 + Math.sin(seconds * 1.45) * .035;
      const radius = size * .37 * pulse;
      const projected = points.map((point) => ({
        x: point.x * cosine - point.z * sine,
        y: point.y + Math.sin(seconds * .72 + point.x * 2.4) * .018,
        z: point.x * sine + point.z * cosine,
      })).sort((a, b) => a.z - b.z);
      projected.forEach((point) => {
        const depth = (point.z + 1) / 2;
        const perspective = .9 + depth * .16;
        const x = size / 2 + point.x * radius * perspective;
        const y = size / 2 + point.y * radius * perspective;
        const dotRadius = .28 + depth * .48;
        const alpha = .17 + depth * .73;
        const red = Math.round(102 + depth * 16);
        const green = Math.round(116 + depth * 17);
        const blue = Math.round(224 + depth * 24);
        context.beginPath();
        context.arc(x, y, dotRadius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
        context.fill();
      });
    };
    let frame = 0;
    let intersecting = true;
    const stop = () => { if (frame) window.cancelAnimationFrame(frame); frame = 0; };
    const tick = (time) => { draw(time / 1000); frame = window.requestAnimationFrame(tick); };
    const start = () => {
      if (reducedMotion || frame || !intersecting || window.document.hidden) return;
      frame = window.requestAnimationFrame(tick);
    };
    const onVisibilityChange = () => { if (window.document.hidden) stop(); else start(); };
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      if (intersecting) start(); else stop();
    }) : null;
    draw(.7);
    if (!reducedMotion) {
      observer?.observe(canvas);
      window.document.addEventListener("visibilitychange", onVisibilityChange);
      start();
    }
    return () => {
      stop();
      observer?.disconnect();
      window.document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [size]);
  return <canvas ref={canvasRef} className="thinking-orb" width={size} height={size} aria-hidden="true" />;
}

function IconForNode({ name, size = 24 }) {
  const props = { size, weight: "duotone", "aria-hidden": true };
  if (name === "user") return <UserCircle {...props} />;
  if (name === "bank") return <Buildings {...props} />;
  if (name === "store") return <FolderOpen {...props} />;
  if (name === "users") return <Users {...props} />;
  if (name === "sparkle") return <Sparkle {...props} />;
  if (name === "check") return <Check {...props} />;
  if (name === "list") return <ListBullets {...props} />;
  if (name === "layers") return <CirclesFour {...props} />;
  if (name === "lightbulb") return <Lightbulb {...props} />;
  if (name === "gear") return <Gear {...props} />;
  if (name === "chart") return <ChartLineUp {...props} />;
  if (name === "calendar") return <CalendarBlank {...props} />;
  if (name === "flag") return <Flag {...props} />;
  if (name === "rocket") return <RocketLaunch {...props} />;
  if (name === "globe") return <GlobeHemisphereWest {...props} />;
  if (name === "chat") return <ChatCircleDots {...props} />;
  if (name === "file") return <FileText {...props} />;
  if (name === "database") return <Database {...props} />;
  if (name === "home") return <Home {...props} />;
  if (name === "briefcase") return <Briefcase {...props} />;
  if (name === "academic") return <AcademicCap {...props} />;
  if (name === "heart") return <Heart {...props} />;
  if (name === "star") return <Star {...props} />;
  if (name === "bolt") return <Bolt {...props} />;
  if (name === "code") return <Code {...props} />;
  if (name === "bug") return <Bug {...props} />;
  if (name === "cloud") return <Cloud {...props} />;
  if (name === "shield") return <Shield {...props} />;
  if (name === "key") return <Key {...props} />;
  if (name === "dollar") return <Dollar {...props} />;
  if (name === "cart") return <ShoppingCart {...props} />;
  if (name === "truck") return <Truck {...props} />;
  if (name === "pin") return <MapPin {...props} />;
  if (name === "megaphone") return <Megaphone {...props} />;
  if (name === "mail") return <Envelope {...props} />;
  if (name === "phone") return <Phone {...props} />;
  if (name === "camera") return <Camera {...props} />;
  if (name === "music") return <Music {...props} />;
  if (name === "tag") return <Tag {...props} />;
  if (name === "wrench") return <Wrench {...props} />;
  return <Brain {...props} />;
}

export function App() {
  const [documents, setDocuments] = useState(() => readLocalDocumentMetadata());
  const [folders, setFolders] = useState(() => readLocalFolders());
  const [route, setRoute] = useState(routeFromPath);
  const [newDialog, setNewDialog] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [openPaletteForCanvasId, setOpenPaletteForCanvasId] = useState(null);
  const consumePaletteOpen = useCallback(() => setOpenPaletteForCanvasId(null), []);
  const [routeLoading, setRouteLoading] = useState(true);
  const [publicDocument, setPublicDocument] = useState(null);
  const [routeError, setRouteError] = useState(null);
  const [loadProgress, setLoadProgress] = useState(6);
  const [loadSlow, setLoadSlow] = useState(false);

  const acceptServerWorkspace = useCallback(async (data) => {
    const serverDocuments = Array.isArray(data.documents) ? data.documents : [];
    setDocuments(serverDocuments);
    writeLocalDocumentMetadata(serverDocuments);
    if (Array.isArray(data.folders)) {
      setFolders(data.folders);
      writeLocalFolders(data.folders);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const slowTimer = window.setTimeout(() => { if (active) setLoadSlow(true); }, 5000);
    const progressTimer = window.setInterval(() => {
      if (active) setLoadProgress((current) => Math.min(current + 2, 24));
    }, 350);
    setRouteLoading(true);
    setLoadProgress(6);
    setLoadSlow(false);
    setRouteError(null);
    if (route.publicView) setPublicDocument(null);
    const onRoute = () => setRoute(routeFromPath());
    window.addEventListener("popstate", onRoute);
    const load = route.publicView
      ? apiRequest(`shared&slug=${encodeURIComponent(route.slug || "")}`, undefined, { signal: controller.signal, onProgress: (progress) => active && setLoadProgress(progress) }).then((data) => {
          if (data.document && active) {
            setLoadProgress(98);
            setPublicDocument(data.document);
            setDocuments((items) => items.some((item) => item.id === data.document.id) ? items.map((item) => item.id === data.document.id ? data.document : item) : [data.document, ...items]);
          }
        })
      : route.screen === "editor" || route.screen === "ux-mapping"
        ? fetchPrivateDocument(route.id || "", { signal: controller.signal, onProgress: (progress) => active && setLoadProgress(progress) }).then((loadedDocument) => {
          if (loadedDocument && active) {
            setLoadProgress(98);
            setDocuments((items) => {
              const next = items.some((item) => item.id === loadedDocument.id)
                ? items.map((item) => item.id === loadedDocument.id ? loadedDocument : item)
                : [loadedDocument, ...items];
              writeLocalDocumentMetadata(next);
              return next;
            });
            void writeLocalDocument(loadedDocument);
            setAuthRequired(false);
          }
        })
        : apiRequest("list", undefined, { signal: controller.signal, onProgress: (progress) => active && setLoadProgress(progress) }).then(async (data) => {
          if (Array.isArray(data.documents) && active) {
            await acceptServerWorkspace(data);
            setLoadProgress(98);
            setAuthRequired(false);
          }
        });
    load.catch((error) => {
      if (!active || error.name === "AbortError") return;
      if (route.publicView) setRouteError(error.status === 404 ? "not-found" : "unavailable");
      else if (error.status === 401) {
        setAuthRequired(true);
        setRouteError(null);
      } else {
        setAuthRequired(false);
        setRouteError(error.status === 404 ? "not-found" : "unavailable");
      }
    })
      .finally(() => {
        window.clearTimeout(slowTimer);
        window.clearInterval(progressTimer);
        if (active) {
          setLoadProgress(100);
          setRouteLoading(false);
        }
      });
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(slowTimer);
      window.clearInterval(progressTimer);
      window.removeEventListener("popstate", onRoute);
    };
  }, [acceptServerWorkspace, route.id, route.publicView, route.screen, route.slug]);

  const commitDocuments = useCallback((updater) => {
    setDocuments((current) => {
      const next = typeof updater === "function" ? updater(current) : updater;
      writeLocalDocumentMetadata(next);
      return next;
    });
  }, []);

  const commitFolders = useCallback((updater) => {
    setFolders((current) => {
      const next = typeof updater === "function" ? updater(current) : updater;
      writeLocalFolders(next);
      return next;
    });
  }, []);

  const saveFolder = (folder) => {
    commitFolders((items) => items.some((item) => item.id === folder.id) ? items.map((item) => item.id === folder.id ? folder : item) : [...items, folder]);
    apiRequest("folder-save", { folder }).catch(() => {});
  };

  const deleteFolder = (folderId) => {
    commitFolders((items) => items.filter((item) => item.id !== folderId));
    commitDocuments((items) => items.map((doc) => doc.folderId === folderId ? { ...doc, folderId: null } : doc));
    apiRequest("folder-delete", { id: folderId }).catch(() => {});
  };

  const moveDocument = async (documentId, folderId) => {
    const current = documents.find((doc) => doc.id === documentId);
    const changed = current ? { ...current, folderId: folderId || null } : null;
    if (!changed) return;
    const previousFolderId = current.folderId || null;
    const nextFolderId = folderId || null;
    commitDocuments((items) => items.map((doc) => doc.id === documentId ? changed : doc));
    try {
      await apiRequest("document-folder", { id: documentId, folderId: nextFolderId });
    } catch (error) {
      commitDocuments((items) => items.map((doc) => doc.id === documentId && (doc.folderId || null) === nextFolderId ? { ...doc, folderId: previousFolderId } : doc));
      throw error;
    }
  };

  const createDocument = async (template) => {
    const id = uid("canvas");
    const templateInfo = templateCatalog.find((item) => item.id === template);
    const title = templateInfo ? `Untitled ${templateInfo.title.toLowerCase()}` : "Untitled canvas";
    const graph = templateGraph(template);
    const doc = { id, title, slug: `${slugify(title)}-${id.slice(-4)}`, shared: false, updatedAt: new Date().toISOString(), ...graph };
    commitDocuments((items) => [doc, ...items]);
    await writeLocalDocument(doc);
    setNewDialog(false);
    try { await apiRequest("save", { document: doc }); }
    catch { /* The editor can still open the locally cached draft. */ }
    setOpenPaletteForCanvasId(template === "blank" ? id : null);
    setLoadProgress(6);
    setLoadSlow(false);
    setRouteError(null);
    setRouteLoading(true);
    navigate(`/editor/${id}`);
  };

  const createUxMappingProject = async () => {
    const id = uid("uxmap");
    const title = "Titan Network App · UX Mapping";
    const doc = {
      id,
      title,
      slug: `${slugify(title)}-${id.slice(-4)}`,
      workspaceType: "ux-mapping",
      uxMapping: createTitanUxMapping(),
      shared: false,
      updatedAt: new Date().toISOString(),
      activePageId: "ux-mapping-page",
      pages: [{ id: "ux-mapping-page", name: "UX Mapping", nodes: [], edges: [], drawings: [], annotations: [] }],
      nodes: [], edges: [], drawings: [], annotations: [],
    };
    commitDocuments((items) => [doc, ...items]);
    await writeLocalDocument(doc);
    try { await apiRequest("save", { document: doc }); }
    catch { /* The project remains available from the local document cache. */ }
    setNewDialog(false);
    navigate(`/ux-mapping/${id}`);
  };

  const createUxMappingCanvas = async (mapping) => {
    const id = uid("canvas");
    const title = "Titan Network App · Case Study Maps";
    const pages = createUxMappingCanvasPages(mapping);
    const doc = normalisePagedDocument({
      id,
      title,
      slug: `${slugify(title)}-${id.slice(-4)}`,
      shared: false,
      guestEditable: false,
      updatedAt: new Date().toISOString(),
      activePageId: pages[0].id,
      pages,
      ...pages[0],
    });
    commitDocuments((items) => [doc, ...items]);
    await writeLocalDocument(doc);
    try {
      const result = await apiRequest("save", { document: doc });
      if (Number.isInteger(result?.revision)) {
        const saved = { ...doc, revision: result.revision };
        await writeLocalDocument(saved);
        setDocuments((items) => items.map((item) => item.id === id ? saved : item));
      }
    } catch { /* The canvas remains available from the local document cache. */ }
    setLoadProgress(6);
    setLoadSlow(false);
    setRouteError(null);
    setRouteLoading(true);
    navigate(`/editor/${id}`);
  };

  const importUxMappingProject = async (file) => {
    if (!file || file.size > 10 * 1024 * 1024) throw new Error("Choose a project JSON file smaller than 10 MB.");
    const payload = JSON.parse(await file.text());
    const project = payload?.type === "mymind-ux-mapping" && payload.version === 1 ? payload.project : payload?.project || payload;
    if (!project?.uxMapping || project.uxMapping.schemaVersion !== 1) throw new Error("This file does not contain a supported UX Mapping project.");
    const id = uid("uxmap");
    const title = String(project.title || "Imported UX Mapping Project").slice(0, 255);
    const doc = { id, title, slug: `${slugify(title)}-${id.slice(-4)}`, workspaceType: "ux-mapping", uxMapping: project.uxMapping, shared: false, updatedAt: new Date().toISOString(), activePageId: "ux-mapping-page", pages: [{ id: "ux-mapping-page", name: "UX Mapping", nodes: [], edges: [], drawings: [], annotations: [] }], nodes: [], edges: [], drawings: [], annotations: [] };
    commitDocuments((items) => [doc, ...items]);
    await writeLocalDocument(doc);
    try { await apiRequest("save", { document: doc }); } catch { /* Keep the imported project locally. */ }
    navigate(`/ux-mapping/${id}`);
  };

  const importDocument = async (file) => {
    const { imported } = await parseMyMindFile(file);
    const id = uid("canvas");
    const title = String(imported.title || file.name?.replace(/\.mymind$/i, "") || "Imported canvas").slice(0, 255);
    const doc = normalisePagedDocument({
      ...imported,
      id,
      title,
      slug: `${slugify(title)}-${id.slice(-4)}`,
      shared: false,
      guestEditable: false,
      folderId: null,
      updatedAt: new Date().toISOString(),
    });
    commitDocuments((items) => [doc, ...items]);
    await writeLocalDocument(doc);
    try { await apiRequest("save", { document: doc }); }
    catch { /* Preserve the imported canvas locally if the API is temporarily unavailable. */ }
    navigate(`/editor/${id}`);
  };

  const deleteDocument = (id) => {
    commitDocuments((items) => items.filter((item) => item.id !== id));
    void removeLocalDocument(id);
    apiRequest("delete", { id }).catch(() => {});
  };

  if (routeLoading) return <LoadingScreen message={route.publicView ? "Opening shared canvas…" : "Opening your workspace…"} progress={loadProgress} slow={loadSlow} />;

  if (authRequired && !route.publicView) {
    return <Login onLogin={async (password) => {
      await apiRequest("login", { password });
      if (route.screen === "editor" || route.screen === "ux-mapping") {
        const loadedDocument = await fetchPrivateDocument(route.id || "");
        if (loadedDocument) {
          setDocuments((items) => items.some((item) => item.id === loadedDocument.id)
            ? items.map((item) => item.id === loadedDocument.id ? loadedDocument : item)
            : [loadedDocument, ...items]);
          void writeLocalDocument(loadedDocument);
        }
      } else {
        const data = await apiRequest("list");
        await acceptServerWorkspace(data);
      }
      setRouteError(null);
      setAuthRequired(false);
    }} serviceUnavailable={routeError === "unavailable"} />;
  }

  if (route.screen === "dashboard") {
    return <Dashboard documents={documents} folders={folders} onNew={() => setNewDialog(true)} onNewUxMapping={createUxMappingProject} onImport={importDocument} onImportUxMapping={importUxMappingProject} onDelete={deleteDocument} onSaveFolder={saveFolder} onDeleteFolder={deleteFolder} onMoveDocument={moveDocument} onLogout={async () => {
      try { await apiRequest("logout", {}); } catch { /* Lock the local UI even if the network drops during logout. */ }
      finally {
        await clearLocalWorkspace();
        setDocuments([]);
        setFolders([]);
        setAuthRequired(true);
        setRouteError(null);
        navigate("/");
      }
    }} dialog={newDialog} closeDialog={() => setNewDialog(false)} createDocument={createDocument} />;
  }

  const document = route.publicView
    ? publicDocument
    : documents.find((item) => item.id === route.id);

  if (route.publicView && routeError === "unavailable") return <ServiceUnavailable />;
  if (!route.publicView && routeError === "unavailable") return <ServiceUnavailable />;
  if (!document) return <NotFound />;

  if (route.screen === "ux-mapping") return <UxMappingWorkspace
    key={`ux-mapping:${document.id}`}
    document={document}
    onBack={() => navigate("/")}
    onSave={async (next) => {
      try {
        const result = await persistCanvasPage(next, { baseRevision: Number.isInteger(next.revision) ? next.revision : null });
        const saved = { ...next, revision: result.revision };
        await scheduleLocalDocumentWrite(saved, 0);
        setDocuments((items) => items.some((item) => item.id === saved.id) ? items.map((item) => item.id === saved.id ? saved : item) : [saved, ...items]);
        return { status: "server" };
      } catch (error) {
        if (error.status === 409) return { status: "conflict" };
        const savedLocally = await scheduleLocalDocumentWrite(next, 0);
        if (savedLocally) setDocuments((items) => items.some((item) => item.id === next.id) ? items.map((item) => item.id === next.id ? next : item) : [next, ...items]);
        return { status: savedLocally ? "local" : "failed" };
      }
    }}
    onCreateEmbedCanvas={createUxMappingCanvas}
    onSaveTitle={(title) => setDocuments((items) => items.map((item) => item.id === document.id ? { ...item, title } : item))}
  />;

  return <Editor
    key={`${document?.id || route.slug}:${route.embedMode ? "embed" : "app"}:${route.pageId || "default"}`}
    initialDocument={document}
    initialPageId={route.pageId}
    initialCommandPaletteOpen={openPaletteForCanvasId === document.id}
    onCommandPaletteOpened={consumePaletteOpen}
    publicView={route.publicView}
    embedMode={route.embedMode}
    onFetchRemote={() => route.publicView
      ? apiRequest(`shared&slug=${encodeURIComponent(route.slug || "")}`).then((data) => data.document)
      : apiRequest(`document&id=${encodeURIComponent(document?.id || "")}`).then((data) => data.document)}
    onPresence={(clientId) => apiRequest("presence", route.publicView
      ? { slug: route.slug, clientId }
      : { documentId: document?.id, clientId })}
    onSave={(next, { localOnly = false, baseRevision = null } = {}) => {
    if (route.publicView) {
      if (localOnly) return Promise.resolve({ status: "local", revision: baseRevision });
      return persistCanvasPage(next, { guest: true, slug: route.slug, baseRevision }).catch((error) => error.status === 409
        ? { status: "conflict", revision: Number(error.payload?.currentRevision ?? baseRevision) }
        : { status: "failed", revision: baseRevision });
    }
    if (localOnly) return scheduleLocalDocumentWrite(next).then((savedLocally) => ({ status: savedLocally ? "local" : "failed", revision: baseRevision }));
    return persistCanvasPage(next, { baseRevision })
      .then((result) => {
        const saved = Number.isInteger(result.revision) ? { ...next, revision: result.revision } : next;
        void scheduleLocalDocumentWrite(saved, 0);
        setDocuments((items) => items.some((item) => item.id === saved.id) ? items.map((item) => item.id === saved.id ? saved : item) : [saved, ...items]);
        return result;
      })
      .catch(async (error) => {
        if (error.status === 409) return { status: "conflict", revision: Number(error.payload?.currentRevision ?? baseRevision) };
        const savedLocally = await scheduleLocalDocumentWrite(next, 0);
        if (savedLocally) setDocuments((items) => items.some((item) => item.id === next.id) ? items.map((item) => item.id === next.id ? next : item) : [next, ...items]);
        return { status: savedLocally ? "local" : "failed", revision: baseRevision };
      });
  }}
  />;
}

function Login({ onLogin, serviceUnavailable = false }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return <div className="login-page">
    <form className="login-card" onSubmit={async (event) => {
      event.preventDefault();
      setBusy(true);
      setError("");
      try { await onLogin(password); }
      catch (loginError) { setError(loginError?.status === 401 ? "That password didn’t work. Please try again." : "MyMind could not reach its database. Please try again in a moment."); }
      finally { setBusy(false); }
    }}>
      <span className="login-icon"><MyMindLogo label="MyMind" /></span>
      {serviceUnavailable && <div className="login-warning">The workspace is locked because its database is currently unavailable.</div>}
      <label className="sr-only" htmlFor="mymind-password">Password</label>
      <input id="mymind-password" type="password" autoFocus autoComplete="current-password" placeholder="••••••••" aria-describedby={error ? "login-error" : undefined} value={password} onChange={(event) => setPassword(event.target.value)} />
      {error && <div className="login-error" id="login-error" role="alert">{error}</div>}
      <button className="primary-button" type="submit" disabled={busy || !password}>{busy ? "Logging in…" : "Log in"}</button>
    </form>
  </div>;
}

function Dashboard({ documents, folders, onNew, onNewUxMapping, onImport, onImportUxMapping, onDelete, onSaveFolder, onDeleteFolder, onMoveDocument, onLogout, dialog, closeDialog, createDocument }) {
  const [query, setQuery] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [importing, setImporting] = useState(false);
  const [importingUx, setImportingUx] = useState(false);
  const [editingFolderId, setEditingFolderId] = useState(null);
  const [folderDraft, setFolderDraft] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [draggedDocumentId, setDraggedDocumentId] = useState(null);
  const [folderDropTarget, setFolderDropTarget] = useState(null);
  const [dashboardToast, setDashboardToast] = useState(null);
  const dashboardImportRef = useRef(null);
  const uxImportRef = useRef(null);
  const folderEditCommittingRef = useRef(false);
  const dashboardToastTimerRef = useRef(null);
  const filtered = documents.filter((doc) => doc.title.toLowerCase().includes(query.toLowerCase()) && (selectedFolder === "all" || (selectedFolder === "unfiled" ? !doc.folderId : doc.folderId === selectedFolder)));
  const draggedDocument = documents.find((doc) => doc.id === draggedDocumentId);
  useEffect(() => () => window.clearTimeout(dashboardToastTimerRef.current), []);
  const showDashboardToast = (type, message) => {
    window.clearTimeout(dashboardToastTimerRef.current);
    setDashboardToast({ id: Date.now(), type, message });
    dashboardToastTimerRef.current = window.setTimeout(() => setDashboardToast(null), 2800);
  };
  const beginFolderEdit = (folder = null) => {
    folderEditCommittingRef.current = false;
    setEditingFolderId(folder?.id || "new");
    setFolderDraft(folder?.name || "New folder");
  };
  const finishFolderEdit = () => {
    if (folderEditCommittingRef.current) return;
    folderEditCommittingRef.current = true;
    const name = folderDraft.trim();
    if (name) {
      const existing = folders.find((folder) => folder.id === editingFolderId);
      onSaveFolder(existing ? { ...existing, name } : { id: uid("folder"), name });
    }
    setEditingFolderId(null);
    setFolderDraft("");
    window.requestAnimationFrame(() => { folderEditCommittingRef.current = false; });
  };
  const cancelFolderEdit = () => {
    folderEditCommittingRef.current = true;
    setEditingFolderId(null);
    setFolderDraft("");
    window.requestAnimationFrame(() => { folderEditCommittingRef.current = false; });
  };
  const confirmDashboardDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.type === "folder") {
      onDeleteFolder(confirmDelete.item.id);
      if (selectedFolder === confirmDelete.item.id) setSelectedFolder("all");
    } else onDelete(confirmDelete.item.id);
    setConfirmDelete(null);
  };
  const folderDropKey = (folderId) => folderId || "unfiled";
  const draggedIdFromEvent = (event) => event.dataTransfer.getData(DOCUMENT_DRAG_TYPE) || draggedDocumentId;
  const canDropDocumentInFolder = (folderId, documentId = draggedDocumentId) => {
    const document = documents.find((item) => item.id === documentId);
    return Boolean(document && (document.folderId || null) !== (folderId || null));
  };
  const moveDocumentWithFeedback = async (documentId, folderId) => {
    const document = documents.find((item) => item.id === documentId);
    const folder = folders.find((item) => item.id === folderId);
    if (!document || (document.folderId || null) === (folderId || null)) return false;
    try {
      await onMoveDocument(documentId, folderId || "");
      showDashboardToast("success", `Moved “${document.title}” to ${folder?.name || "Unfiled"}.`);
      return true;
    } catch {
      showDashboardToast("error", `Couldn’t move “${document.title}”. Your previous folder was restored.`);
      return false;
    }
  };
  const folderDropClass = (folderId) => {
    if (!draggedDocument) return "";
    if (!canDropDocumentInFolder(folderId)) return " is-drop-unavailable";
    return ` is-drop-ready${folderDropTarget === folderDropKey(folderId) ? " is-drop-active" : ""}`;
  };
  const folderDropProps = (folderId) => ({
    onDragEnter: (event) => {
      const documentId = draggedIdFromEvent(event);
      if (canDropDocumentInFolder(folderId, documentId)) setFolderDropTarget(folderDropKey(folderId));
    },
    onDragOver: (event) => {
      const documentId = draggedIdFromEvent(event);
      if (!canDropDocumentInFolder(folderId, documentId)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      if (folderDropTarget !== folderDropKey(folderId)) setFolderDropTarget(folderDropKey(folderId));
    },
    onDragLeave: (event) => {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      if (folderDropTarget === folderDropKey(folderId)) setFolderDropTarget(null);
    },
    onDrop: async (event) => {
      event.preventDefault();
      const documentId = draggedIdFromEvent(event);
      const document = documents.find((item) => item.id === documentId);
      if (document && canDropDocumentInFolder(folderId, documentId)) {
        await moveDocumentWithFeedback(documentId, folderId);
      }
      setDraggedDocumentId(null);
      setFolderDropTarget(null);
    },
  });
  return (
    <div className="app-shell dashboard-shell">
      <header className="topbar dashboard-topbar">
        <Brand />
        <label className="search-field dashboard-search"><MagnifyingGlass size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search canvases" aria-label="Search canvases" /></label>
        <div className="topbar-actions"><button className="secondary-button dashboard-logout" onClick={onLogout}><Logout size={17} /> Logout</button><div className="avatar">CU</div></div>
      </header>
      <div className="dashboard-body">
        <aside className="folder-sidebar" aria-label="Canvas folders">
            <div className="folder-sidebar-heading"><strong>{draggedDocument ? "Drop into a folder" : "Folders"}</strong><button aria-label="Add folder" title="Add folder" onClick={() => beginFolderEdit()}><Plus size={16} /></button></div>
            <button className={`${selectedFolder === "all" ? "active" : ""}${draggedDocument ? " is-drop-unavailable" : ""}`} onClick={() => setSelectedFolder("all")}><Squares2X2Icon width="16" /><span>All canvases</span><small>{documents.length}</small></button>
            <button {...folderDropProps("")} className={`${selectedFolder === "unfiled" ? "active" : ""}${folderDropClass("")}`} onClick={() => setSelectedFolder("unfiled")}><FolderOpen size={16} /><span>Unfiled</span></button>
            <div className="folder-list">
              {editingFolderId === "new" && <form className="folder-row folder-edit-row" onSubmit={(event) => { event.preventDefault(); finishFolderEdit(); }}><FolderOpen size={16} /><input autoFocus value={folderDraft} aria-label="New folder name" onFocus={(event) => event.currentTarget.select()} onChange={(event) => setFolderDraft(event.target.value)} onBlur={finishFolderEdit} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); cancelFolderEdit(); } }} /></form>}
              {folders.map((folder) => editingFolderId === folder.id
                ? <form key={folder.id} className={`folder-row folder-edit-row ${selectedFolder === folder.id ? "active" : ""}`} onSubmit={(event) => { event.preventDefault(); finishFolderEdit(); }}><FolderOpen size={16} /><input autoFocus value={folderDraft} aria-label={`Rename ${folder.name}`} onFocus={(event) => event.currentTarget.select()} onChange={(event) => setFolderDraft(event.target.value)} onBlur={finishFolderEdit} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); cancelFolderEdit(); } }} /></form>
                : <div {...folderDropProps(folder.id)} key={folder.id} className={`folder-row ${selectedFolder === folder.id ? "active" : ""}${folderDropClass(folder.id)}`}><button onClick={() => setSelectedFolder(folder.id)}><FolderOpen size={16} /><span>{folder.name}</span></button><div><button aria-label={`Rename ${folder.name}`} onClick={() => beginFolderEdit(folder)}><Pen size={13} /></button><button aria-label={`Delete ${folder.name}`} onClick={() => setConfirmDelete({ type: "folder", item: folder })}><Trash size={13} /></button></div></div>)}
            </div>
        </aside>
        <main className="dashboard">
          <div className="dashboard-inner">
            <section className="dashboard-heading">
              <div><h1>{selectedFolder === "all" ? "All canvases" : selectedFolder === "unfiled" ? "Unfiled" : folders.find((folder) => folder.id === selectedFolder)?.name || "Canvases"}</h1></div>
              <div className="dashboard-heading-actions">
                <button className="secondary-button ux-dashboard-action" onClick={onNewUxMapping}><Workflow size={16} /> UX Mapping</button>
                <button className="secondary-button ux-dashboard-action" disabled={importingUx} onClick={() => uxImportRef.current?.click()}><ArrowDownTrayIcon width="16" /> {importingUx ? "Importing…" : "Import UX JSON"}</button>
                <input ref={uxImportRef} className="visually-hidden-input" type="file" accept=".json,application/json" onChange={async (event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (!file) return;
                  setImportingUx(true);
                  try { await onImportUxMapping(file); }
                  catch (error) { window.alert(error instanceof Error ? error.message : "MyMind could not import this UX Mapping project."); }
                  finally { setImportingUx(false); }
                }} />
                <button className="secondary-button" disabled={importing} onClick={() => dashboardImportRef.current?.click()}><ArrowDownTrayIcon width="18" /> {importing ? "Importing…" : "Import .mymind"}</button>
                <input ref={dashboardImportRef} className="visually-hidden-input" type="file" accept=".mymind,application/vnd.mymind.canvas+json,application/json" onChange={async (event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (!file) return;
                  setImporting(true);
                  try { await onImport(file); }
                  catch (error) { window.alert(error instanceof Error ? error.message : "MyMind could not import this canvas."); }
                  finally { setImporting(false); }
                }} />
                <div className="new-canvas-trigger">
                  <button className="primary-button" onClick={onNew}><Plus size={18} weight="bold" /> New canvas</button>
                  {dialog && <NewCanvasMenu onClose={closeDialog} onCreate={createDocument} />}
                </div>
              </div>
            </section>
            <div className="dashboard-content">
              <section className="document-grid">
                {filtered.map((doc) => <DocumentCard key={doc.id} document={doc} folders={folders} onMove={moveDocumentWithFeedback} onDelete={() => setConfirmDelete({ type: "file", item: doc })} isDragging={draggedDocumentId === doc.id} onDragStart={(documentId) => { setDraggedDocumentId(documentId); setFolderDropTarget(null); }} onDragEnd={() => { setDraggedDocumentId(null); setFolderDropTarget(null); }} />)}
                <button className="new-card" onClick={onNew}><span><Plus size={22} /></span><strong>Create a canvas</strong><small>Start blank or use a template</small></button>
              </section>
            </div>
          </div>
        </main>
      </div>
      {dashboardToast && <div key={dashboardToast.id} className={`dashboard-toast is-${dashboardToast.type}`} role={dashboardToast.type === "error" ? "alert" : "status"} aria-live={dashboardToast.type === "error" ? "assertive" : "polite"}>{dashboardToast.type === "success" ? <Check size={17} /> : <X size={17} />}<span>{dashboardToast.message}</span></div>}
      {confirmDelete && <ConfirmDialog title={confirmDelete.type === "folder" ? `Delete “${confirmDelete.item.name}”?` : `Delete “${confirmDelete.item.title}”?`} message={confirmDelete.type === "folder" ? "The folder will be deleted. Its canvases will remain available in All canvases." : "This canvas and its saved content will be permanently deleted."} confirmLabel={confirmDelete.type === "folder" ? "Delete folder" : "Delete canvas"} onClose={() => setConfirmDelete(null)} onConfirm={confirmDashboardDelete} />}
    </div>
  );
}

function Brand({ interactive = true }) {
  const content = <span className="brand-mark"><MyMindLogo /></span>;
  return interactive ? <button className="brand" aria-label="MyMind" onClick={() => navigate("/")}>{content}</button> : <span className="brand" aria-label="MyMind">{content}</span>;
}

function MyMindLogo({ label = "" }) {
  return <img className="mymind-logo" src={`${APP_BASE}mymind-logo.svg`} alt={label} />;
}

function previewFromDocument(document) {
  if (Array.isArray(document?.nodes) || Array.isArray(document?.drawings)) {
    return { nodes: document.nodes || [], edges: document.edges || [], drawings: document.drawings || [] };
  }
  const pages = Array.isArray(document?.pages) ? document.pages : [];
  if (!pages.length) return null;
  const page = pages.find((item) => item.id === document.activePageId) || pages[0];
  return { nodes: page.nodes || [], edges: page.edges || [], drawings: page.drawings || [] };
}

function CanvasDocumentPreview({ document }) {
  const [preview, setPreview] = useState(() => previewFromDocument(document));
  useEffect(() => {
    const supplied = previewFromDocument(document);
    setPreview(supplied);
    if (supplied) return undefined;
    let active = true;
    const controller = new AbortController();
    void (async () => {
      const cached = await readLocalDocument(document.id);
      if (!active) return;
      const cachedPreview = previewFromDocument(cached);
      if (cachedPreview) setPreview(cachedPreview);
      if (cachedPreview && Number(cached?.revision || 0) === Number(document.revision || 0)) return;
      try {
        const result = await apiRequest(`document-preview&id=${encodeURIComponent(document.id)}`, undefined, { signal: controller.signal });
        if (active && result?.preview) setPreview(result.preview);
      } catch (error) {
        if (error.name !== "AbortError" && active && !cachedPreview) setPreview({ nodes: [], edges: [], drawings: [] });
      }
    })();
    return () => { active = false; controller.abort(); };
  }, [document.id, document.revision]);

  if (!preview) return <div className="document-preview-loading" aria-hidden="true"><i /><i /><i /></div>;
  const nodes = (preview.nodes || []).slice(0, 32);
  const edges = (preview.edges || []).slice(0, 64);
  const drawings = (preview.drawings || []).filter((drawing) => drawing.points?.length).slice(0, 12);
  if (!nodes.length && !drawings.length) return <span className="document-preview-empty">Empty canvas</span>;

  const sizedNodes = nodes.map((node) => {
    const dimensions = nodeDimensions(node);
    return { ...node, x: Number(node.x) || 0, y: Number(node.y) || 0, width: Number(dimensions.width) || NODE_SIZE.width, height: Number(dimensions.height) || NODE_SIZE.height };
  });
  const nodeMap = Object.fromEntries(sizedNodes.map((node) => [node.id, node]));
  const bounds = [];
  sizedNodes.forEach((node) => {
    const visual = isLineNode(node) ? lineVisualBounds(node) : { minX: Number(node.x) || 0, minY: Number(node.y) || 0, maxX: (Number(node.x) || 0) + node.width, maxY: (Number(node.y) || 0) + node.height };
    bounds.push({ x: visual.minX, y: visual.minY });
    bounds.push({ x: visual.maxX, y: visual.maxY });
  });
  drawings.forEach((drawing) => (drawing.points || []).forEach((point) => bounds.push({ x: Number(point.x) || 0, y: Number(point.y) || 0 })));
  const minX = Math.min(...bounds.map((point) => point.x));
  const minY = Math.min(...bounds.map((point) => point.y));
  const maxX = Math.max(...bounds.map((point) => point.x));
  const maxY = Math.max(...bounds.map((point) => point.y));
  const padding = Math.max(34, Math.max(maxX - minX, maxY - minY) * .06);
  const viewBox = `${minX - padding} ${minY - padding} ${Math.max(120, maxX - minX + padding * 2)} ${Math.max(80, maxY - minY + padding * 2)}`;

  return <svg className="document-preview-art" viewBox={viewBox} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs><marker id={`thumbnail-arrow-${document.id}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#a9b1c0" /></marker><marker id={`thumbnail-circle-${document.id}`} markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><circle cx="4.5" cy="4.5" r="3.2" fill="#fff" stroke="#a9b1c0" strokeWidth="1.5" /></marker></defs>
    <g className="document-preview-edges">{edges.map((edge) => {
      const source = nodeMap[edge.source];
      const target = nodeMap[edge.target];
      if (!source || !target) return null;
      const sx = source.x + source.width / 2;
      const sy = source.y + source.height / 2;
      const tx = target.x + target.width / 2;
      const ty = target.y + target.height / 2;
      const bend = Math.max(30, Math.abs(tx - sx) * .42);
      return <path key={edge.id} d={`M ${sx} ${sy} C ${sx + bend} ${sy}, ${tx - bend} ${ty}, ${tx} ${ty}`} markerEnd={`url(#thumbnail-arrow-${document.id})`} />;
    })}</g>
    <g className="document-preview-drawings">{drawings.map((drawing) => <path key={drawing.id} d={drawingPath(drawing.points)} style={{ stroke: drawing.color || "#697386", strokeWidth: drawing.width || 2.4, opacity: drawing.mode === "highlighter" ? .45 : .82 }} />)}</g>
    <g className="document-preview-nodes">{sizedNodes.map((node) => {
      const x = Number(node.x) || 0;
      const y = Number(node.y) || 0;
      const tone = palette[node.color] || palette.slate;
      const transform = node.rotation ? `rotate(${node.rotation} ${x + node.width / 2} ${y + node.height / 2})` : undefined;
      if (isLineNode(node)) {
        const centerY = y + node.height / 2;
        const curve = Number(node.curve) || 0;
        const path = curve ? `M ${x} ${centerY} Q ${x + node.width / 2} ${centerY + curve} ${x + node.width} ${centerY}` : `M ${x} ${centerY} L ${x + node.width} ${centerY}`;
        const marker = (side) => lineEndpointShape(node, side) === "arrow" ? `url(#thumbnail-arrow-${document.id})` : lineEndpointShape(node, side) === "circle" ? `url(#thumbnail-circle-${document.id})` : undefined;
        return <path key={node.id} d={path} fill="none" stroke={lineStrokeColor(node)} strokeWidth={node.strokeWidth || 3} strokeLinecap="round" strokeDasharray={node.lineStyle === "dashed" ? "9 7" : undefined} markerStart={marker("start")} markerEnd={marker("end")} transform={transform} />;
      }
      if (node.type === "basic-shape") {
        const fill = node.fillColor === "transparent" ? "none" : node.fillColor || tone.soft;
        const stroke = node.outlineColor === "transparent" ? "none" : node.outlineColor || tone.accent;
        if (node.shapeKind === "circle") return <ellipse key={node.id} cx={x + node.width / 2} cy={y + node.height / 2} rx={node.width / 2} ry={node.height / 2} fill={fill} stroke={stroke} strokeWidth={node.strokeWidth || 3} transform={transform} />;
        if (node.shapeKind === "triangle") return <path key={node.id} d={`M ${x + node.width / 2} ${y} L ${x + node.width} ${y + node.height} L ${x} ${y + node.height} Z`} fill={fill} stroke={stroke} strokeWidth={node.strokeWidth || 3} transform={transform} />;
        return <rect key={node.id} x={x} y={y} width={node.width} height={node.height} rx={Math.min(18, node.height * .16)} fill={fill} stroke={stroke} strokeWidth={node.strokeWidth || 3} transform={transform} />;
      }
      if (node.shape === "decision") return <path key={node.id} d={`M ${x + node.width / 2} ${y} L ${x + node.width} ${y + node.height / 2} L ${x + node.width / 2} ${y + node.height} L ${x} ${y + node.height / 2} Z`} fill={tone.soft} stroke={tone.accent} strokeWidth="3" transform={transform} />;
      if (node.type === "text") return <g key={node.id} transform={transform}><rect x={x} y={y + node.height * .22} width={node.width * .86} height={Math.max(5, node.height * .12)} rx="3" fill={tone.accent} /><rect x={x} y={y + node.height * .48} width={node.width * .62} height={Math.max(4, node.height * .09)} rx="3" fill={tone.accent} opacity=".42" /></g>;
      const special = ["image", "link", "table", "document", "code", "checklist"].includes(node.type);
      return <g key={node.id} transform={transform}><rect x={x} y={y} width={node.width} height={node.height} rx={Math.min(18, node.height * .18)} fill={special ? tone.soft : "#fff"} stroke={tone.accent} strokeWidth="2.5" /><circle cx={x + Math.min(28, node.width * .16)} cy={y + node.height / 2} r={Math.min(9, node.height * .12)} fill={tone.accent} /><rect x={x + Math.min(46, node.width * .25)} y={y + node.height * .34} width={node.width * .48} height={Math.max(4, node.height * .08)} rx="3" fill={tone.accent} opacity=".78" /><rect x={x + Math.min(46, node.width * .25)} y={y + node.height * .56} width={node.width * .32} height={Math.max(3, node.height * .06)} rx="3" fill={tone.accent} opacity=".3" /></g>;
    })}</g>
  </svg>;
}

function DocumentCard({ document, folders, onMove, onDelete, isDragging, onDragStart, onDragEnd }) {
  // The dashboard list endpoint intentionally returns metadata only. Full graph
  // data is fetched when a canvas opens, so thumbnail data is loaded separately.
  const [folderOpen, setFolderOpen] = useState(false);
  const folderPickerRef = useRef(null);
  const selectedFolder = folders.find((folder) => folder.id === document.folderId);
  useEffect(() => {
    if (!folderOpen) return undefined;
    const close = (event) => { if (!folderPickerRef.current?.contains(event.target)) setFolderOpen(false); };
    const closeOnEscape = (event) => { if (event.key === "Escape") setFolderOpen(false); };
    window.document.addEventListener("pointerdown", close);
    window.addEventListener("keydown", closeOnEscape);
    return () => { window.document.removeEventListener("pointerdown", close); window.removeEventListener("keydown", closeOnEscape); };
  }, [folderOpen]);
  const moveToFolder = (folderId) => {
    onMove(document.id, folderId);
    setFolderOpen(false);
  };
  return (
    <article className={`document-card ${folderOpen ? "folder-menu-open" : ""}${isDragging ? " is-dragging" : ""}`} draggable onDragStart={(event) => {
      if (event.target.closest?.("button, input, a, [role='option']")) {
        event.preventDefault();
        return;
      }
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData(DOCUMENT_DRAG_TYPE, document.id);
      event.dataTransfer.setData("text/plain", document.title);
      onDragStart(document.id);
    }} onDragEnd={onDragEnd} onClick={() => navigate(document.workspaceType === "ux-mapping" ? `/ux-mapping/${document.id}` : `/editor/${document.id}`)}>
      <div className="document-preview">
        <CanvasDocumentPreview document={document} />
        {document.workspaceType === "ux-mapping" && <span className="ux-document-badge"><Workflow size={13} /> UX Mapping</span>}
      </div>
      <div className="document-meta">
        <div><h2>{document.title}</h2><p>Updated {new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(document.updatedAt))}</p><div ref={folderPickerRef} className={`folder-picker ${folderOpen ? "open" : ""}`} onClick={(event) => event.stopPropagation()}><button type="button" className="folder-picker-trigger" aria-label={`Move ${document.title} to a folder`} aria-haspopup="listbox" aria-expanded={folderOpen} onClick={() => setFolderOpen((open) => !open)}><FolderOpen size={13} /><span>{selectedFolder?.name || "Unfiled"}</span><CaretDown size={11} /></button>{folderOpen && <div className="folder-picker-menu" role="listbox" aria-label={`Choose folder for ${document.title}`}><strong>Move to folder</strong><button role="option" aria-selected={!document.folderId} className={!document.folderId ? "selected" : ""} onClick={() => moveToFolder("")}><span className="folder-option-check">{!document.folderId && <Check size={13} />}</span><FolderOpen size={14} /><span>Unfiled</span></button>{folders.map((folder) => <button key={folder.id} role="option" aria-selected={document.folderId === folder.id} className={document.folderId === folder.id ? "selected" : ""} onClick={() => moveToFolder(folder.id)}><span className="folder-option-check">{document.folderId === folder.id && <Check size={13} />}</span><FolderOpen size={14} /><span>{folder.name}</span></button>)}</div>}</div></div>
        <button className="card-delete" aria-label={`Delete ${document.title}`} onClick={(event) => { event.stopPropagation(); onDelete(); }}><Trash size={17} /></button>
      </div>
      {document.shared && <span className="shared-badge"><ShareNetwork size={13} /> Shared</span>}
    </article>
  );
}

function NewCanvasMenu({ onClose, onCreate }) {
  useModalKeyboard(onClose, () => onCreate("blank"));
  return <>
    <div className="popover-backdrop" onMouseDown={onClose} />
    <div className="new-canvas-menu template-gallery" role="menu" aria-label="Template gallery" onMouseDown={(event) => event.stopPropagation()}>
      <div className="template-gallery-heading"><div><strong>Templates gallery</strong><small>Choose a ready-to-edit canvas</small></div><button aria-label="Close template gallery" onClick={onClose}><X size={16} /></button></div>
      <div className="template-gallery-grid">
        <button role="menuitem" style={{ "--stagger": 0 }} onClick={() => onCreate("blank")}><span className="template-icon"><StickyNote size={19} /></span><span><strong>Blank Canvas</strong><small>Start from an open canvas</small></span></button>
        {templateCatalog.map((template, index) => { const TemplateIcon = LucideIcons[template.icon] || Sparkle; return <button key={template.id} role="menuitem" style={{ "--stagger": index + 1 }} onClick={() => onCreate(template.id)}><span className="template-icon"><TemplateIcon size={19} /></span><span><strong>{template.title}</strong><small>{template.description}</small></span></button>; })}
      </div>
    </div>
  </>;
}

function ConfirmDialog({ title, message, confirmLabel, onClose, onConfirm }) {
  useModalKeyboard(onClose, onConfirm);
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className="modal compact-modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-dialog-title" aria-describedby="confirm-dialog-message" onMouseDown={(event) => event.stopPropagation()}>
      <div className="modal-header"><h2 id="confirm-dialog-title">{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={17} /></button></div>
      <p id="confirm-dialog-message">{message}</p>
      <div className="modal-actions"><button className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button danger-button" autoFocus onClick={onConfirm}><Trash size={15} /> {confirmLabel}</button></div>
    </div>
  </div>;
}

function Editor({ initialDocument, initialPageId = "", initialCommandPaletteOpen = false, onCommandPaletteOpened, publicView: isPublicLink, embedMode = false, onSave, onFetchRemote, onPresence }) {
  const fallback = useMemo(() => ({ id: uid("canvas"), title: "Shared canvas unavailable", slug: "unavailable", shared: false, updatedAt: new Date().toISOString(), ...blankTemplate() }), []);
  const preferredPageIdRef = useRef(initialPageId || initialDocument?.activePageId || "");
  const [document, setDocument] = useState(() => {
    const normalised = normalisePagedDocument(initialDocument || fallback);
    const requestedPageId = normalised.pages.some((page) => page.id === preferredPageIdRef.current)
      ? preferredPageIdRef.current
      : normalised.pages[0]?.id;
    preferredPageIdRef.current = requestedPageId || "";
    return requestedPageId ? activatePage(normalised, requestedPageId) : normalised;
  });
  const [selection, setSelection] = useState([]);
  const [edgeSelection, setEdgeSelection] = useState([]);
  const [drawingSelection, setDrawingSelection] = useState([]);
  const [marquee, setMarquee] = useState(null);
  const [draftDrawing, setDraftDrawing] = useState(null);
  const [penWidth, setPenWidth] = useState(2.4);
  const [penColor, setPenColor] = useState("#3f4652");
  const [penStreamline, setPenStreamline] = useState(.65);
  const [penMode, setPenMode] = useState("pen");
  const [pan, setPan] = useState({ x: 80, y: 90 });
  const [zoom, setZoom] = useState(.9);
  const [tool, setTool] = useState(embedMode ? "hand" : "select");
  const [connectionSource, setConnectionSource] = useState(null);
  const [connectionPreview, setConnectionPreview] = useState(null);
  const [connectionTargetId, setConnectionTargetId] = useState(null);
  const [connectionTargetPort, setConnectionTargetPort] = useState(null);
  const [reconnectPreview, setReconnectPreview] = useState(null);
  const [nodeMenu, setNodeMenu] = useState(false);
  const [shapeMenuOpen, setShapeMenuOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportScope, setExportScope] = useState("all");
  const [shareOpen, setShareOpen] = useState(false);
  const [exportReady, setExportReady] = useState(null);
  const [exportBusy, setExportBusy] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(initialCommandPaletteOpen);
  useEffect(() => { if (initialCommandPaletteOpen) onCommandPaletteOpened?.(); }, []);
  const [flowGeneratorOpen, setFlowGeneratorOpen] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [imageSourceOpen, setImageSourceOpen] = useState(false);
  const [saveState, setSaveState] = useState("Saved");
  const [editingNode, setEditingNode] = useState(null);
  const [editingEdge, setEditingEdge] = useState(null);
  const [nodeToolbarMenu, setNodeToolbarMenu] = useState(null);
  const [edgeToolbarMenu, setEdgeToolbarMenu] = useState(null);
  const [selectedAnnotationId, setSelectedAnnotationId] = useState(null);
  const [pendingAnnotation, setPendingAnnotation] = useState(null);
  const [annotationsVisible, setAnnotationsVisible] = useState(true);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [spaceHeld, setSpaceHeld] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [rotationFeedback, setRotationFeedback] = useState(null);
  const [rotationModeId, setRotationModeId] = useState(null);
  const [mediaUpload, setMediaUpload] = useState(null);
  const [guestWelcomeOpen, setGuestWelcomeOpen] = useState(isPublicLink && !embedMode);
  const [participants, setParticipants] = useState([]);
  const [zoomMenuOpen, setZoomMenuOpen] = useState(false);
  const [iconBrowserOpen, setIconBrowserOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileInsertOpen, setMobileInsertOpen] = useState(false);
  const [drawingToolbarMounted, setDrawingToolbarMounted] = useState(false);
  const [drawingToolbarExiting, setDrawingToolbarExiting] = useState(false);
  const [alignToolbarMounted, setAlignToolbarMounted] = useState(false);
  const [alignToolbarExiting, setAlignToolbarExiting] = useState(false);
  const [alignToolbarHiddenByEscape, setAlignToolbarHiddenByEscape] = useState(false);
  const canvasRef = useRef(null);
  const touchPointersRef = useRef(new Map());
  const pinchRef = useRef(null);
  const imageInputRef = useRef(null);
  const tableInputRef = useRef(null);
  const dragRef = useRef(null);
  const saveTimer = useRef(null);
  const remoteSaveChain = useRef(Promise.resolve());
  const pendingSaveRef = useRef(null);
  const onSaveRef = useRef(onSave);
  const onFetchRemoteRef = useRef(onFetchRemote);
  const onPresenceRef = useRef(onPresence);
  const serverRevisionRef = useRef(Number.isInteger(initialDocument?.revision) ? initialDocument.revision : null);
  const conflictRef = useRef(false);
  const presenceClientRef = useRef(presenceClientId());
  const clipboardRef = useRef(null);
  const feedbackTimer = useRef(null);
  const previousToolRef = useRef(tool);
  const historyRef = useRef({ past: [], future: [] });
  const publicView = embedMode || (isPublicLink && !document.guestEditable);
  const collaborationEnabled = Boolean(initialDocument && (isPublicLink || document.shared));

  useEffect(() => {
    if (!embedMode || window.parent === window) return undefined;
    const releaseOnEscape = (event) => {
      if (event.key === "Escape") window.parent.postMessage({ type: "mymind:release-embed" }, "*");
    };
    window.addEventListener("keydown", releaseOnEscape);
    return () => window.removeEventListener("keydown", releaseOnEscape);
  }, [embedMode]);

  const wantsDrawingToolbar = tool === "pen" || drawingSelection.length > 0;
  useEffect(() => {
    if (previousToolRef.current === "pen" && tool !== "pen") setDrawingSelection([]);
    previousToolRef.current = tool;
  }, [tool]);
  useEffect(() => {
    if (wantsDrawingToolbar) {
      setDrawingToolbarMounted(true);
      setDrawingToolbarExiting(false);
      return undefined;
    }
    if (!drawingToolbarMounted) return undefined;
    setDrawingToolbarExiting(true);
    const timer = window.setTimeout(() => { setDrawingToolbarMounted(false); setDrawingToolbarExiting(false); }, 170);
    return () => window.clearTimeout(timer);
  }, [drawingToolbarMounted, wantsDrawingToolbar]);

  const selectedGroupCount = selection.length + drawingSelection.length;
  const previousSelectionRef = useRef({ count: 0, key: "" });
  useEffect(() => {
    const key = `${selection.join(",")}|${drawingSelection.join(",")}`;
    if (selectedGroupCount !== previousSelectionRef.current.count || key !== previousSelectionRef.current.key) {
      if (selectedGroupCount > 1) setAlignToolbarHiddenByEscape(false);
      previousSelectionRef.current = { count: selectedGroupCount, key };
    }
  }, [selection, drawingSelection, selectedGroupCount]);

  const wantsAlignmentToolbar = selectedGroupCount > 1;
  useEffect(() => {
    if (!wantsAlignmentToolbar || alignToolbarHiddenByEscape) {
      if (!alignToolbarMounted) return undefined;
      setAlignToolbarExiting(true);
      const timer = window.setTimeout(() => {
        setAlignToolbarMounted(false);
        setAlignToolbarExiting(false);
      }, 170);
      return () => window.clearTimeout(timer);
    }
    setAlignToolbarMounted(true);
    setAlignToolbarExiting(false);
    return undefined;
  }, [alignToolbarHiddenByEscape, alignToolbarMounted, wantsAlignmentToolbar]);

  const finishSave = useCallback((result, savedDocument) => {
    const status = result?.status || "failed";
    if (status === "conflict") {
      conflictRef.current = true;
      setSaveState("Refresh to sync");
      return;
    }
    if (Number.isFinite(Number(result?.revision))) serverRevisionRef.current = Number(result.revision);
    const isLatest = pendingSaveRef.current === savedDocument;
    if (isLatest) pendingSaveRef.current = null;
    setSaveState(isLatest ? (status === "failed" ? "Save failed" : status === "local" ? "Saved locally" : "Saved") : "Saving…");
  }, []);

  const enqueueRemoteSave = useCallback((documentToSave) => {
    remoteSaveChain.current = remoteSaveChain.current.catch(() => {}).then(async () => {
      if (conflictRef.current || pendingSaveRef.current !== documentToSave) return;
      const result = await onSaveRef.current(documentToSave, { baseRevision: serverRevisionRef.current });
      finishSave(result, documentToSave);
    });
    return remoteSaveChain.current;
  }, [finishSave]);

  const acceptApiRevision = useCallback((response) => {
    if (Number.isInteger(response?.revision)) serverRevisionRef.current = response.revision;
  }, []);

  const updateDocument = useCallback((updater, { immediate = false } = {}) => {
    if (publicView) return;
    setDocument((current) => {
      const nextValue = typeof updater === "function" ? updater(current) : updater;
      const next = syncActivePage({ ...nextValue, updatedAt: new Date().toISOString() });
      if (!saveTimer.current) {
        historyRef.current.past = [...historyRef.current.past.slice(-59), current];
        historyRef.current.future = [];
      }
      setSaveState("Saving…");
      pendingSaveRef.current = next;
      queueMicrotask(() => onSaveRef.current(next, { localOnly: true, baseRevision: serverRevisionRef.current }));
      clearTimeout(saveTimer.current);
      if (conflictRef.current) {
        setSaveState("Refresh to sync");
        return next;
      }
      if (immediate) {
        saveTimer.current = null;
        enqueueRemoteSave(next);
        return next;
      }
      saveTimer.current = setTimeout(() => {
        saveTimer.current = null;
        enqueueRemoteSave(next);
      }, 320);
      return next;
    });
  }, [enqueueRemoteSave, publicView]);

  useEffect(() => {
    if (isPublicLink) return;
    const expectedSlug = documentSlug(document.title, document.id);
    if (document.slug === expectedSlug) return;
    updateDocument((doc) => ({ ...doc, slug: expectedSlug }), { immediate: true });
  }, [document.id, document.slug, document.title, isPublicLink, updateDocument]);

  const showFeedback = useCallback((type, count = 1) => {
    clearTimeout(feedbackTimer.current);
    setFeedback({ id: Date.now(), type, count });
    feedbackTimer.current = setTimeout(() => setFeedback(null), 1800);
  }, []);

  const applyHistory = useCallback((direction) => {
    if (publicView) return;
    const source = direction === "undo" ? historyRef.current.past : historyRef.current.future;
    if (!source.length) return;
    showFeedback(direction);
    setDocument((current) => {
      const next = syncActivePage({ ...source[source.length - 1], updatedAt: new Date().toISOString() });
      const destination = direction === "undo" ? "future" : "past";
      historyRef.current[direction === "undo" ? "past" : "future"] = source.slice(0, -1);
      historyRef.current[destination] = [...historyRef.current[destination].slice(-59), current];
      clearTimeout(saveTimer.current);
      setSaveState("Saving…");
      pendingSaveRef.current = next;
      queueMicrotask(() => onSaveRef.current(next, { localOnly: true, baseRevision: serverRevisionRef.current }));
      saveTimer.current = setTimeout(() => {
        saveTimer.current = null;
        enqueueRemoteSave(next);
      }, 80);
      return next;
    });
    setContextMenu(null);
  }, [enqueueRemoteSave, publicView, showFeedback]);

  useEffect(() => {
    onSaveRef.current = onSave;
    onFetchRemoteRef.current = onFetchRemote;
    onPresenceRef.current = onPresence;
  }, [onFetchRemote, onPresence, onSave]);
  useEffect(() => {
    if (isPublicLink || !selection.length) return undefined;
    const selectedTableIds = new Set(selection.filter((id) => document.nodes.some((node) => node.id === id && node.type === "table")));
    if (!selectedTableIds.size) return undefined;
    const onOutsideCanvasPointerDown = (event) => {
      if (canvasRef.current?.contains(event.target)) return;
      setSelection((current) => current.filter((id) => !selectedTableIds.has(id)));
    };
    window.document.addEventListener("pointerdown", onOutsideCanvasPointerDown, true);
    return () => window.document.removeEventListener("pointerdown", onOutsideCanvasPointerDown, true);
  }, [document.nodes, isPublicLink, selection]);
  useEffect(() => () => {
    clearTimeout(saveTimer.current);
    clearTimeout(feedbackTimer.current);
    if (pendingSaveRef.current && !conflictRef.current) enqueueRemoteSave(pendingSaveRef.current);
  }, [enqueueRemoteSave]);

  useEffect(() => {
    if (!collaborationEnabled) { setParticipants([]); return undefined; }
    let stopped = false;
    const heartbeat = async () => {
      try {
        const result = await onPresenceRef.current?.(presenceClientRef.current);
        if (!stopped && Array.isArray(result?.participants)) setParticipants(result.participants);
      } catch { /* Presence is optional and never blocks editing. */ }
    };
    heartbeat();
    const timer = window.setInterval(heartbeat, 8000);
    return () => { stopped = true; window.clearInterval(timer); };
  }, [collaborationEnabled]);

  useEffect(() => {
    if (!collaborationEnabled) return undefined;
    let stopped = false;
    const refresh = async () => {
      if (conflictRef.current || pendingSaveRef.current || dragRef.current) return;
      try {
        const remote = await onFetchRemoteRef.current?.();
        const remoteRevision = Number(remote?.revision || 0);
        if (stopped || !remote || remoteRevision <= serverRevisionRef.current) return;
        const normalised = normalisePagedDocument(remote);
        const requestedPageId = normalised.pages.some((page) => page.id === preferredPageIdRef.current)
          ? preferredPageIdRef.current
          : normalised.pages[0]?.id;
        preferredPageIdRef.current = requestedPageId || "";
        const next = requestedPageId ? activatePage(normalised, requestedPageId) : normalised;
        serverRevisionRef.current = remoteRevision;
        setDocument(next);
        setSaveState(publicView ? "View only" : "Saved");
        onSaveRef.current(next, { localOnly: true, baseRevision: remoteRevision });
      } catch { /* Keep the current canvas available during transient network failures. */ }
    };
    const timer = window.setInterval(refresh, publicView ? 2500 : 3500);
    return () => { stopped = true; window.clearInterval(timer); };
  }, [collaborationEnabled, publicView]);

  const clearCanvasSelection = () => {
    setSelection([]);
    setEdgeSelection([]);
    setDrawingSelection([]);
    setSelectedAnnotationId(null);
    setEditingNode(null);
    setEditingEdge(null);
    setConnectionSource(null);
    setRotationModeId(null);
  };

  const switchPage = (pageId) => {
    if (pageId === document.activePageId) return;
    preferredPageIdRef.current = pageId;
    if (isPublicLink) setDocument((current) => activatePage(current, pageId));
    else updateDocument((current) => activatePage(current, pageId));
    clearCanvasSelection();
  };

  const addPage = () => {
    const page = { id: uid("page"), name: `Page ${(document.pages || []).length + 1}`, nodes: [], edges: [], drawings: [], annotations: [] };
    updateDocument((current) => { const synced = syncActivePage(current); return activatePage({ ...synced, pages: [...synced.pages, page] }, page.id); });
    clearCanvasSelection();
  };

  const renamePage = (pageId, name) => {
    const nextName = String(name || "").trim();
    if (!nextName) return;
    updateDocument((current) => ({ ...current, pages: current.pages.map((page) => page.id === pageId ? { ...page, name: nextName } : page) }));
  };

  const deletePage = (pageId) => {
    if (document.pages.length <= 1) return;
    updateDocument((current) => {
      const synced = syncActivePage(current);
      const index = synced.pages.findIndex((page) => page.id === pageId);
      const pages = synced.pages.filter((page) => page.id !== pageId);
      if (pageId !== synced.activePageId) return { ...synced, pages };
      const nextPage = pages[Math.min(Math.max(index, 0), pages.length - 1)];
      return activatePage({ ...synced, pages }, nextPage.id);
    });
    clearCanvasSelection();
  };

  useEffect(() => {
    if (!connectionSource) {
      setConnectionPreview(null);
      setConnectionTargetId(null);
      setConnectionTargetPort(null);
    }
  }, [connectionSource]);

  const nodeMap = useMemo(() => Object.fromEntries(document.nodes.map((node) => [node.id, node])), [document.nodes]);
  const collapsedNodeIds = useMemo(() => new Set(document.edges.filter((edge) => edge.hidden && edge.hiddenNodeId).map((edge) => edge.hiddenNodeId)), [document.edges]);
  const [vanishingNodeIds, setVanishingNodeIds] = useState(() => new Set());
  const [vanishingEdgeIds, setVanishingEdgeIds] = useState(() => new Set());
  const prevCollapsedNodeIdsRef = useRef(new Set());
  const prevHiddenEdgeIdsRef = useRef(new Set());
  useEffect(() => {
    const previousNodeIds = prevCollapsedNodeIdsRef.current;
    const newlyHiddenNodeIds = [...collapsedNodeIds].filter((id) => !previousNodeIds.has(id));
    prevCollapsedNodeIdsRef.current = collapsedNodeIds;
    const hiddenEdgeIds = new Set(document.edges.filter((edge) => edge.hidden).map((edge) => edge.id));
    const previousEdgeIds = prevHiddenEdgeIdsRef.current;
    const newlyHiddenEdgeIds = [...hiddenEdgeIds].filter((id) => !previousEdgeIds.has(id));
    prevHiddenEdgeIdsRef.current = hiddenEdgeIds;
    if (!newlyHiddenNodeIds.length && !newlyHiddenEdgeIds.length) return;
    if (newlyHiddenNodeIds.length) setVanishingNodeIds((current) => new Set([...current, ...newlyHiddenNodeIds]));
    if (newlyHiddenEdgeIds.length) setVanishingEdgeIds((current) => new Set([...current, ...newlyHiddenEdgeIds]));
    const timer = setTimeout(() => {
      if (newlyHiddenNodeIds.length) setVanishingNodeIds((current) => { const next = new Set(current); newlyHiddenNodeIds.forEach((id) => next.delete(id)); return next; });
      if (newlyHiddenEdgeIds.length) setVanishingEdgeIds((current) => { const next = new Set(current); newlyHiddenEdgeIds.forEach((id) => next.delete(id)); return next; });
    }, 200);
    return () => clearTimeout(timer);
  }, [collapsedNodeIds, document.edges]);
  const selectedBounds = useMemo(() => selectedElementsBounds(
    document.nodes.filter((node) => selection.includes(node.id) && !collapsedNodeIds.has(node.id)),
    (document.drawings || []).filter((drawing) => drawingSelection.includes(drawing.id)),
  ), [collapsedNodeIds, document.drawings, document.nodes, drawingSelection, selection]);

  const alignSelected = useCallback((mode) => {
    if (!selectedBounds || selectedGroupCount <= 1) return;
    const nodeIds = new Set(selection);
    const drawingIds = new Set(drawingSelection);
    const nodeBoundsCache = new Map(document.nodes.filter((node) => nodeIds.has(node.id)).map((node) => [node.id, nodeDimensions(node)]));
    const drawingBoundsCache = new Map((document.drawings || []).filter((drawing) => drawingIds.has(drawing.id)).map((drawing) => [drawing.id, drawingBounds(drawing)]));

    updateDocument((doc) => ({
      ...doc,
      nodes: doc.nodes.map((node) => {
        if (!nodeIds.has(node.id)) return node;
        const size = nodeBoundsCache.get(node.id) || nodeDimensions(node);
        const x = mode === "left" ? selectedBounds.x : mode === "center" ? selectedBounds.x + (selectedBounds.width - size.width) / 2 : mode === "right" ? selectedBounds.x + selectedBounds.width - size.width : node.x;
        const y = mode === "top" ? selectedBounds.y : mode === "middle" ? selectedBounds.y + (selectedBounds.height - size.height) / 2 : mode === "bottom" ? selectedBounds.y + selectedBounds.height - size.height : node.y;
        return { ...node, x, y };
      }),
      drawings: (doc.drawings || []).map((drawing) => {
        if (!drawingIds.has(drawing.id)) return drawing;
        const bounds = drawingBoundsCache.get(drawing.id);
        if (!bounds) return drawing;
        const dx = mode === "left" ? selectedBounds.x - bounds.minX : mode === "center" ? selectedBounds.x + (selectedBounds.width - (bounds.maxX - bounds.minX)) / 2 - bounds.minX : mode === "right" ? selectedBounds.x + selectedBounds.width - (bounds.maxX - bounds.minX) - bounds.minX : 0;
        const dy = mode === "top" ? selectedBounds.y - bounds.minY : mode === "middle" ? selectedBounds.y + (selectedBounds.height - (bounds.maxY - bounds.minY)) / 2 - bounds.minY : mode === "bottom" ? selectedBounds.y + selectedBounds.height - (bounds.maxY - bounds.minY) - bounds.minY : 0;
        return { ...drawing, points: drawing.points.map((point) => ({ x: point.x + dx, y: point.y + dy })) };
      }),
    }));
    showFeedback("aligned", selectedGroupCount);
  }, [drawingSelection, document.drawings, document.nodes, selectedBounds, selectedGroupCount, selection, showFeedback, updateDocument]);

  const addNode = useCallback((kind = "idea") => {
    const centerX = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - NODE_SIZE.width / 2;
    const centerY = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - NODE_SIZE.height / 2;
    const presets = {
      idea: ["New idea", "Add a short note", "brain", "violet"],
      person: ["Person", "Role or audience", "user", "blue"],
      process: ["Process step", "Describe what happens", "gear", "aqua", "process"],
      outcome: ["Outcome", "Expected result", "check", "amber"],
      decision: ["Decision?", "Yes or no", "check", "amber", "decision"],
      terminator: ["Start / End", "Flow boundary", "flag", "violet", "terminator"],
      data: ["Input / Output", "Data entering or leaving", "database", "blue", "data"],
    };
    const [label, subtitle, icon, color, shape] = presets[kind];
    const node = { id: uid("node"), x: centerX + Math.random() * 40, y: centerY + Math.random() * 40, label, subtitle, icon, color, ...(shape ? { shape } : {}) };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setNodeMenu(false);
  }, [pan.x, pan.y, updateDocument, zoom]);

  const insertGeneratedFlow = useCallback((flow) => {
    const allowedTypes = new Set(["start", "process", "decision", "input", "end"]);
    const incomingNodes = Array.isArray(flow?.nodes) ? flow.nodes.slice(0, 24) : [];
    const sourceIds = new Set();
    const validNodes = incomingNodes.filter((node) => {
      const id = String(node?.id || "").trim();
      if (!id || sourceIds.has(id) || !allowedTypes.has(node?.type)) return false;
      sourceIds.add(id);
      return String(node?.title || "").trim().length > 0;
    });
    if (validNodes.length < 2) throw new Error("The generated flow did not contain enough valid steps.");

    const idMap = new Map(validNodes.map((node) => [String(node.id), uid("flow-node")]));
    const columns = validNodes.map((node) => Math.max(0, Math.min(12, Math.round(Number(node.column) || 0))));
    const rows = validNodes.map((node) => Math.max(0, Math.min(8, Math.round(Number(node.row) || 0))));
    const minColumn = Math.min(...columns);
    const minRow = Math.min(...rows);
    const maxColumn = Math.max(...columns);
    const maxRow = Math.max(...rows);
    const columnGap = 270;
    const rowGap = 170;
    const layoutWidth = (maxColumn - minColumn) * columnGap + 230;
    const layoutHeight = (maxRow - minRow) * rowGap + 150;
    const canvasWidth = canvasRef.current?.clientWidth || 900;
    const canvasHeight = canvasRef.current?.clientHeight || 700;
    const currentCenterX = (canvasWidth / 2 - pan.x) / zoom;
    const currentCenterY = (canvasHeight / 2 - pan.y) / zoom;
    const originX = currentCenterX - layoutWidth / 2;
    const originY = currentCenterY - layoutHeight / 2;
    const typePreset = {
      start: { shape: "terminator", color: "violet" },
      process: { shape: "process", color: "aqua" },
      decision: { shape: "decision", color: "amber" },
      input: { shape: "data", color: "blue" },
      end: { shape: "terminator", color: "violet" },
    };
    const nodes = validNodes.map((node) => ({
      id: idMap.get(String(node.id)),
      x: originX + (Math.round(Number(node.column) || 0) - minColumn) * columnGap,
      y: originY + (Math.round(Number(node.row) || 0) - minRow) * rowGap,
      label: String(node.title).trim().slice(0, 120),
      subtitle: String(node.description || "").trim().slice(0, 240),
      icon: null,
      ...typePreset[node.type],
    }));
    const edges = (Array.isArray(flow?.edges) ? flow.edges : []).slice(0, 36).flatMap((edge) => {
      const source = idMap.get(String(edge?.source || ""));
      const target = idMap.get(String(edge?.target || ""));
      if (!source || !target || source === target) return [];
      const sourceNode = validNodes.find((node) => String(node.id) === String(edge.source));
      const targetNode = validNodes.find((node) => String(node.id) === String(edge.target));
      const vertical = Number(sourceNode?.column) === Number(targetNode?.column);
      return [{ id: uid("edge"), source, target, label: String(edge?.label || "").trim().slice(0, 48), routing: "orthogonal", sourcePort: vertical ? "bottom" : "right", targetPort: vertical ? "top" : "left" }];
    });
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, ...nodes], edges: [...doc.edges, ...edges] }), { immediate: true });
    setSelection(nodes.map((node) => node.id));
    setEdgeSelection([]);
    setDrawingSelection([]);
    setTool("select");
    const nextZoom = Math.min(1, Math.max(.35, Math.min((canvasWidth - 96) / layoutWidth, (canvasHeight - 128) / layoutHeight)));
    setZoom(nextZoom);
    setPan({ x: canvasWidth / 2 - currentCenterX * nextZoom, y: canvasHeight / 2 - currentCenterY * nextZoom });
    showFeedback("generated", nodes.length);
  }, [pan.x, pan.y, showFeedback, updateDocument, zoom]);

  const generateFlow = useCallback(async ({ text, useSample }) => {
    const flow = useSample ? ONBOARDING_FLOW_SAMPLE : await apiRequest("flow-generate", { text });
    insertGeneratedFlow(flow);
    return flow;
  }, [insertGeneratedFlow]);

  const addTextNode = useCallback((initialLabel = "Add text") => {
    const label = String(initialLabel || "Add text").slice(0, 2000);
    const fontSize = 24;
    const { width, height } = fittedTextDimensions(label, fontSize);
    const centerX = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
    const centerY = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
    const node = { id: uid("node"), type: "text", x: centerX, y: centerY, width, height, label, fontSize, textFit: "auto", textAlign: "left", color: "slate" };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setEdgeSelection([]);
    setEditingNode(node.id);
  }, [pan.x, pan.y, updateDocument, zoom]);

  const addCodeNode = useCallback(() => {
    const viewportWidth = (canvasRef.current?.clientWidth || 420) / zoom;
    const width = Math.min(360, Math.max(260, viewportWidth - 48));
    const height = 220;
    const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
    const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
    const node = { id: uid("code"), type: "code", x, y, width, height, label: "// Add your code here", language: "Code", color: "slate" };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setDrawingSelection([]);
    setEdgeSelection([]);
    setNodeMenu(false);
    setTool("select");
    setEditingNode(node.id);
  }, [pan.x, pan.y, updateDocument, zoom]);

  const addChecklistNode = useCallback(() => {
    const width = 320;
    const height = 220;
    const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
    const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
    const node = {
      id: uid("checklist"),
      type: "checklist",
      x,
      y,
      width,
      height,
      label: "Task list",
      color: "slate",
      dueDate: "",
      items: [{ id: uid("task"), text: "", completed: false }],
    };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setDrawingSelection([]);
    setEdgeSelection([]);
    setNodeMenu(false);
    setTool("select");
  }, [pan.x, pan.y, updateDocument, zoom]);

  const addTableNode = useCallback(() => {
    const viewportWidth = (canvasRef.current?.clientWidth || 620) / zoom;
    const width = Math.min(620, Math.max(420, viewportWidth - 64));
    const height = 300;
    const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
    const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
    const node = {
      id: uid("table"),
      type: "table",
      x,
      y,
      width,
      height,
      label: "Table",
      color: "slate",
      columnTones: ["slate", "aqua", "blue"],
      rows: [["Column 1", "Column 2", "Column 3"], ["", "", ""], ["", "", ""]],
    };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setDrawingSelection([]);
    setEdgeSelection([]);
    setNodeMenu(false);
    setTool("select");
  }, [pan.x, pan.y, updateDocument, zoom]);

  const addImportedFile = useCallback(async (file) => {
    try {
      const extension = file.name.split(".").pop()?.toLowerCase();
      if (!["csv", "xlsx", "pdf", "doc", "docx"].includes(extension)) throw new Error("Choose a CSV, Excel, PDF, or Word file.");
      if (["csv", "xlsx"].includes(extension)) {
        const rows = await parseTabularFile(file);
        const width = Math.min(760, Math.max(420, (canvasRef.current?.clientWidth || 760) / zoom - 64));
        const height = Math.min(420, Math.max(240, 54 + Math.min(rows.length, 12) * 32));
        const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
        const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
        const node = { id: uid("table"), type: "table", x, y, width, height, label: file.name.replace(/\.(csv|xlsx)$/i, ""), fileName: file.name, rows };
        updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
        setSelection([node.id]);
        setDrawingSelection([]);
        setEdgeSelection([]);
        setTool("select");
        return;
      }
      if (file.size > 25 * 1024 * 1024) throw new Error("PDF and Word files are limited to 25 MB.");
      setMediaUpload({ name: file.name, progress: 2, status: "Preparing document…" });
      const documentText = extension === "docx" ? parseDocxText(await file.arrayBuffer()) : "";
      const fileUrl = await uploadMediaFile(file, (progress) => setMediaUpload({ name: file.name, progress, status: progress < 100 ? "Uploading document…" : "Finishing…" }), isPublicLink ? document.slug : "");
      const width = Math.min(760, Math.max(480, (canvasRef.current?.clientWidth || 760) / zoom - 64));
      const height = Math.min(560, Math.max(340, (canvasRef.current?.clientHeight || 620) / zoom - 120));
      const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
      const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
      const node = { id: uid("document"), type: "document", documentKind: extension === "pdf" ? "pdf" : "word", x, y, width, height, label: file.name.replace(/\.(pdf|docx?)$/i, ""), fileName: file.name, fileUrl, mimeType: file.type, documentText };
      updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
      setSelection([node.id]);
      setDrawingSelection([]);
      setEdgeSelection([]);
      setTool("select");
      setMediaUpload(null);
    } catch (error) {
      setMediaUpload(null);
      window.alert(error instanceof Error ? error.message : "MyMind could not import this file.");
    }
  }, [document.slug, isPublicLink, pan.x, pan.y, updateDocument, zoom]);

  const addIconNode = useCallback((iconName) => {
    const width = 64;
    const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
    const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - width / 2;
    const node = { id: uid("icon"), type: "icon", iconName, label: iconName.replace(/Icon$/, "").replace(/([a-z])([A-Z])/g, "$1 $2"), x, y, width, height: width, color: "slate" };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setDrawingSelection([]);
    setEdgeSelection([]);
    setIconBrowserOpen(false);
  }, [pan.x, pan.y, updateDocument, zoom]);

  const addLineShape = useCallback(() => {
    if (publicView) return;
    const width = 220;
    const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
    const height = 24;
    const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
    const node = { id: uid("line"), type: "basic-shape", shapeKind: "line", x, y, width, height, rotation: 0, fillColor: "transparent", outlineColor: "#5367ef", strokeWidth: 3, lineStyle: "solid", startShape: "none", endShape: "none", curve: 0, label: "" };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setEdgeSelection([]);
    setDrawingSelection([]);
    setShapeMenuOpen(false);
    setTool("select");
  }, [pan.x, pan.y, publicView, updateDocument, zoom]);

  const addBasicShape = useCallback((shapeKind) => {
    if (publicView) return;
    const proportional = ["circle", "square"].includes(shapeKind);
    const width = proportional ? 140 : 180;
    const height = proportional ? 140 : 120;
    const x = (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2;
    const y = (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - height / 2;
    const node = { id: uid("shape"), type: "basic-shape", shapeKind, x, y, width, height, rotation: 0, fillColor: "#eef1ff", outlineColor: "#5367ef", label: "" };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setEdgeSelection([]);
    setDrawingSelection([]);
    setShapeMenuOpen(false);
    setTool("select");
  }, [pan.x, pan.y, publicView, updateDocument, zoom]);

  const addImageFile = useCallback(async (file, clientPoint) => {
    if (publicView || !file?.type?.startsWith("image/")) return;
    const hostableImage = ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(file.type);
    const isLargeUpload = file.size > 10 * 1024 * 1024 && hostableImage;
    if (isLargeUpload) setMediaUpload({ name: file.name || "Large image", progress: 2, status: "Preparing upload…" });
    try {
      const image = await readImageFile(file, { metadataOnly: isLargeUpload });
      let imageData = image.dataUrl;
      if (hostableImage) {
        try {
          imageData = await uploadMediaFile(file, isLargeUpload ? (progress) => setMediaUpload({ name: file.name || "Large image", progress, status: progress < 100 ? "Uploading…" : "Finishing…" }) : undefined, isPublicLink ? document.slug : "");
        } catch (error) {
          if (isLargeUpload) throw error;
          /* Keep the optimized data URL as an offline development fallback. */
        }
      }
      const bounds = canvasRef.current?.getBoundingClientRect();
      const x = clientPoint && bounds ? (clientPoint.x - bounds.left - pan.x) / zoom - 140 : (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - 140;
      const y = clientPoint && bounds ? (clientPoint.y - bounds.top - pan.y) / zoom - 90 : (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - 90;
      const node = { id: uid("image"), type: "image", x, y, label: file.name?.replace(/\.[^.]+$/, "") || "Image", imageData, aspectRatio: image.aspectRatio, mimeType: image.mimeType, isSvg: image.isSvg, isGif: image.isGif, width: 280, cropAspect: "original", cropZoom: 1, cropX: 50, cropY: 50 };
      updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
      setSelection([node.id]);
      setEdgeSelection([]);
      if (isLargeUpload) {
        setMediaUpload({ name: file.name || "Large image", progress: 100, status: "Ready!" });
        setTimeout(() => setMediaUpload(null), 900);
      }
    } catch {
      if (isLargeUpload) {
        setMediaUpload({ name: file.name || "Large image", progress: 0, status: "Upload failed. Try a file under 25 MB.", error: true });
        setTimeout(() => setMediaUpload(null), 3200);
      }
    }
  }, [document.slug, isPublicLink, pan.x, pan.y, publicView, updateDocument, zoom]);

  const addImageUrl = useCallback(async (value) => {
    if (publicView) return;
    const imageUrl = normaliseLinkUrl(value);
    if (!imageUrl) throw new Error("Enter a valid image URL.");
    setMediaUpload({ name: imageUrl, progress: 18, status: "Checking image…" });
    let image;
    try {
      image = await new Promise((resolve, reject) => {
        const probe = new Image();
        const timer = window.setTimeout(() => reject(new Error("The image took too long to respond.")), 8000);
        probe.onload = () => {
          window.clearTimeout(timer);
          resolve({ width: probe.naturalWidth || 1, height: probe.naturalHeight || 1 });
        };
        probe.onerror = () => {
          window.clearTimeout(timer);
          reject(new Error("That URL did not return a usable image."));
        };
        probe.referrerPolicy = "no-referrer";
        probe.src = imageUrl;
      });
    } catch (error) {
      setMediaUpload({ name: imageUrl, progress: 0, status: error instanceof Error ? error.message : "Image could not be loaded.", error: true });
      window.setTimeout(() => setMediaUpload(null), 3200);
      throw error;
    }
    const width = 280;
    const aspectRatio = image.width / image.height;
    const node = {
      id: uid("image"),
      type: "image",
      x: (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - width / 2,
      y: (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - (width / aspectRatio) / 2,
      label: new URL(imageUrl).pathname.split("/").pop()?.replace(/\.[^.]+$/, "") || "Remote image",
      imageData: imageUrl,
      aspectRatio,
      mimeType: "image/remote",
      isSvg: /\.svg(?:$|[?#])/i.test(imageUrl),
      isGif: /\.gif(?:$|[?#])/i.test(imageUrl),
      width,
      cropAspect: "original",
      cropZoom: 1,
      cropX: 50,
      cropY: 50,
    };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([node.id]);
    setEdgeSelection([]);
    setDrawingSelection([]);
    setMediaUpload({ name: node.label, progress: 100, status: "Image added" });
    window.setTimeout(() => setMediaUpload(null), 900);
  }, [pan.x, pan.y, publicView, updateDocument, zoom]);

  const addLinkNode = useCallback(async (value, linkDisplay = "card") => {
    if (publicView) return;
    const linkUrl = normaliseLinkUrl(value);
    if (!linkUrl) return;
    const parsed = new URL(linkUrl);
    const mediaPreview = mediaPreviewForUrl(linkUrl);
    const id = uid("link");
    const node = {
      id,
      type: "link",
      x: (canvasRef.current?.clientWidth / 2 - pan.x) / zoom - 150,
      y: (canvasRef.current?.clientHeight / 2 - pan.y) / zoom - 98,
      label: parsed.hostname.replace(/^www\./, ""),
      subtitle: linkUrl,
      linkUrl,
      domain: parsed.hostname.replace(/^www\./, ""),
      thumbnail: mediaPreview.thumbnail || `${parsed.origin}/favicon.ico`,
      thumbnailKind: mediaPreview.thumbnailKind || "favicon",
      linkDisplay,
      ...(linkDisplay === "embed" ? { width: 560, height: 340 } : {}),
      ...mediaPreview,
      color: "blue",
    };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node] }));
    setSelection([id]);
    setEdgeSelection([]);
    setDrawingSelection([]);
    if (linkDisplay === "embed") return;
    try {
      const preview = await apiRequest("link-preview", { url: linkUrl });
      updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((item) => item.id === id ? {
        ...item,
        label: preview.title || item.label,
        subtitle: preview.description || item.subtitle,
        thumbnail: preview.image || preview.icon || item.thumbnail,
        thumbnailKind: preview.image ? "preview" : item.thumbnailKind,
      } : item) }));
    } catch { /* Keep the immediate domain and favicon fallback. */ }
  }, [pan.x, pan.y, publicView, updateDocument, zoom]);

  const beginAnnotation = (clientX, clientY) => {
    const bounds = canvasRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setPendingAnnotation({ x: (clientX - bounds.left - pan.x) / zoom, y: (clientY - bounds.top - pan.y) / zoom });
  };

  const addAnnotation = async ({ comment, author }) => {
    if (!pendingAnnotation) return;
    if (isPublicLink) {
      const response = await apiRequest("comment", { slug: document.slug, pageId: document.activePageId, annotation: { ...pendingAnnotation, comment, author } });
      acceptApiRevision(response);
      if (!response.annotation) throw new Error("Comment could not be saved");
      rememberAnnotationToken(response.annotation.id, response.editToken);
      setDocument((current) => syncActivePage({ ...current, annotations: [...(current.annotations || []), response.annotation] }));
      setSelectedAnnotationId(response.annotation.id);
    } else {
      const annotations = document.annotations || [];
      const annotation = { id: uid("annotation"), number: Math.max(0, ...annotations.map((item) => Number(item.number) || 0)) + 1, ...pendingAnnotation, comment, author: author || "Christine", createdAt: new Date().toISOString(), replies: [] };
      updateDocument((doc) => ({ ...doc, annotations: [...(doc.annotations || []), annotation] }));
      setSelectedAnnotationId(annotation.id);
    }
    setPendingAnnotation(null);
  };

  const canManageAnnotation = (itemId) => !isPublicLink || !!annotationTokens()[itemId];

  const updateAnnotationComment = async (annotationId, comment) => {
    if (isPublicLink) {
      const response = await apiRequest("annotation", { slug: document.slug, pageId: document.activePageId, annotationId, operation: "update", comment, token: annotationTokens()[annotationId] });
      acceptApiRevision(response);
      setDocument((current) => syncActivePage({ ...current, annotations: response.annotations || current.annotations }));
    } else updateDocument((doc) => ({ ...doc, annotations: (doc.annotations || []).map((item) => item.id === annotationId ? { ...item, comment, editedAt: new Date().toISOString() } : item) }));
  };

  const deleteAnnotation = async (annotationId) => {
    if (isPublicLink) {
      const response = await apiRequest("annotation", { slug: document.slug, pageId: document.activePageId, annotationId, operation: "delete", token: annotationTokens()[annotationId] });
      acceptApiRevision(response);
      setDocument((current) => syncActivePage({ ...current, annotations: response.annotations || [] }));
    } else updateDocument((doc) => ({ ...doc, annotations: (doc.annotations || []).filter((item) => item.id !== annotationId), deletedAnnotationIds: [...new Set([...(doc.deletedAnnotationIds || []), annotationId])] }));
    setSelectedAnnotationId(null);
  };

  const addAnnotationReply = async (annotationId, { comment, author }) => {
    if (isPublicLink) {
      const response = await apiRequest("annotation", { slug: document.slug, pageId: document.activePageId, annotationId, operation: "reply", comment, author });
      acceptApiRevision(response);
      rememberAnnotationToken(response.reply?.id, response.editToken);
      setDocument((current) => syncActivePage({ ...current, annotations: response.annotations || current.annotations }));
    } else {
      const reply = { id: uid("reply"), comment, author: author || "Christine", createdAt: new Date().toISOString() };
      updateDocument((doc) => ({ ...doc, annotations: (doc.annotations || []).map((item) => item.id === annotationId ? { ...item, replies: [...(item.replies || []), reply] } : item) }));
    }
  };

  const mutateAnnotationReply = async (annotationId, replyId, operation, comment = "") => {
    if (isPublicLink) {
      const response = await apiRequest("annotation", { slug: document.slug, pageId: document.activePageId, annotationId, replyId, operation, comment, token: annotationTokens()[replyId] });
      acceptApiRevision(response);
      setDocument((current) => syncActivePage({ ...current, annotations: response.annotations || current.annotations }));
    } else updateDocument((doc) => ({ ...doc, annotations: (doc.annotations || []).map((item) => item.id === annotationId ? { ...item, replies: (item.replies || []).flatMap((reply) => reply.id !== replyId ? [reply] : operation === "reply-delete" ? [] : [{ ...reply, comment, editedAt: new Date().toISOString() }]) } : item), ...(operation === "reply-delete" ? { deletedReplyIds: [...new Set([...(doc.deletedReplyIds || []), replyId])] } : {}) }));
  };

  const startAnnotationDrag = (annotation, event) => {
    if (tool !== "select" || !canManageAnnotation(annotation.id)) return;
    event.preventDefault();
    dragRef.current = { type: "annotation", id: annotation.id, startX: event.clientX, startY: event.clientY, annotationX: annotation.x, annotationY: annotation.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const addConnectedNode = useCallback((sourceId) => {
    if (publicView) return;
    const source = document.nodes.find((node) => node.id === sourceId);
    if (!source) return;
    const branchCount = document.edges.filter((edge) => edge.source === sourceId).length;
    const node = {
      id: uid("node"),
      x: source.x + 300,
      y: source.y + branchCount * 112,
      label: "New node",
      subtitle: "Add a short note",
      icon: "lightbulb",
      color: source.color || "violet",
      customColor: source.customColor || null,
    };
    const flowchartEdge = !!source.shape;
    const edge = { id: uid("edge"), source: sourceId, target: node.id, label: source.shape === "decision" ? "Yes" : "", ...(flowchartEdge ? { routing: "orthogonal", sourcePort: "right" } : {}) };
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, node], edges: [...doc.edges, edge] }));
    setSelection([node.id]);
    setEdgeSelection([]);
    requestAnimationFrame(() => window.document.querySelector(`[data-node-id="${node.id}"]`)?.focus());
  }, [document.edges, document.nodes, publicView, updateDocument]);

  const createConnection = (sourceInfo, targetNode, targetPort = "auto") => {
    if (!sourceInfo || !targetNode || sourceInfo.nodeId === targetNode.id) return false;
    const edgeId = uid("edge");
    const sourceNode = document.nodes.find((item) => item.id === sourceInfo.nodeId);
    if (!nodeAllowsConnections(sourceNode) || !nodeAllowsConnections(targetNode)) return false;
    const isFlowchart = !!(sourceNode.shape || targetNode.shape);
    const label = sourceNode.shape === "decision" ? (sourceInfo.port === "bottom" ? "No" : "Yes") : "";
    updateDocument((doc) => ({ ...doc, edges: [...doc.edges, { id: edgeId, source: sourceInfo.nodeId, target: targetNode.id, label, sourcePort: sourceInfo.port, targetPort, ...(isFlowchart ? { routing: "orthogonal" } : {}) }] }));
    setConnectionSource(null);
    setTool("select");
    setSelection([]);
    setEdgeSelection([edgeId]);
    return true;
  };

  const activateConnectionPort = (node, port) => {
    if (publicView || !nodeAllowsConnections(node)) return;
    if (!connectionSource || connectionSource.nodeId === node.id) {
      setTool("connect");
      setConnectionSource({ nodeId: node.id, port });
      setConnectionPreview(null);
      setSelection([node.id]);
      setEdgeSelection([]);
      setDrawingSelection([]);
      return;
    }
    createConnection(connectionSource, node, port);
  };

  const startReconnect = (edge, side, event) => {
    if (publicView) return;
    event.preventDefault();
    event.stopPropagation();
    const bounds = canvasRef.current.getBoundingClientRect();
    const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
    setEditingEdge(null);
    setEdgeToolbarMenu(null);
    setReconnectPreview({ edgeId: edge.id, side, point });
    setConnectionTargetId(null);
    dragRef.current = { type: "reconnect", edgeId: edge.id, side };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const startEdgeBend = (edge, axis, event) => {
    if (publicView) return;
    event.preventDefault();
    event.stopPropagation();
    const source = document.nodes.find((node) => node.id === edge.source);
    const target = document.nodes.find((node) => node.id === edge.target);
    if (!source || !target) return;
    const geometry = edgeGeometry(edge, source, target);
    const coordinate = axis === "y" ? geometry.bendHandleY : geometry.bendHandleX;
    updateDocument((doc) => ({ ...doc, edges: doc.edges.map((item) => item.id === edge.id ? { ...item, routing: "orthogonal", bendAxis: axis, ...(axis === "y" ? { bendY: coordinate } : { bendX: coordinate }) } : item) }));
    setEditingEdge(null);
    setEdgeToolbarMenu(null);
    dragRef.current = { type: "edge-bend", edgeId: edge.id, axis };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const startSelectionDrag = (event, nodeIds, drawingIds) => {
    event.preventDefault();
    dragRef.current = {
      type: "selection",
      startX: event.clientX,
      startY: event.clientY,
      nodes: document.nodes.filter((node) => nodeIds.includes(node.id)).map((node) => ({ id: node.id, x: node.x, y: node.y })),
      drawings: (document.drawings || []).filter((drawing) => drawingIds.includes(drawing.id)).map((drawing) => ({ id: drawing.id, points: drawing.points.map((point) => ({ ...point })) })),
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onCanvasPointerDown = (event) => {
    if (pinchRef.current) return;
    if (nodeToolbarMenu || edgeToolbarMenu) {
      setNodeToolbarMenu(null);
      setEdgeToolbarMenu(null);
      event.preventDefault();
      return;
    }
    setContextMenu(null);
    setPagesOpen(false);
    setNodeMenu(false);
    setShapeMenuOpen(false);
    const wantsToPan = tool === "hand" || event.button === 1 || spaceHeld;
    if (wantsToPan) {
      event.preventDefault();
      dragRef.current = { type: "pan", startX: event.clientX, startY: event.clientY, panX: pan.x, panY: pan.y };
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    if (tool === "annotate") {
      beginAnnotation(event.clientX, event.clientY);
      event.preventDefault();
      return;
    }
    if (tool === "pen" && !publicView) {
      event.preventDefault();
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      setDraftDrawing({ id: uid("drawing"), points: [{ ...point, pressure: event.pressure || .5 }], color: penColor, width: penWidth, streamline: penStreamline, mode: penMode });
      setSelection([]); setEdgeSelection([]); setDrawingSelection([]);
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    if (event.target !== event.currentTarget && !event.target.classList.contains("edge-layer")) return;
    if (tool === "select" && !publicView) {
      event.preventDefault();
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      const additive = event.shiftKey;
      const baseNodeIds = additive ? selection : [];
      const baseDrawingIds = additive ? drawingSelection : [];
      if (!additive) { setSelection([]); setDrawingSelection([]); }
      setEdgeSelection([]);
      setSelectedAnnotationId(null);
      setNodeToolbarMenu(null);
      setMarquee({ x: point.x, y: point.y, width: 0, height: 0 });
      dragRef.current = { type: "marquee", start: point, baseNodeIds, baseDrawingIds };
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    setSelection([]);
    setEdgeSelection([]);
    setDrawingSelection([]);
    setSelectedAnnotationId(null);
  };

  const onCanvasPointerDownCapture = (event) => {
    if (event.pointerType !== "touch") return;
    touchPointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (touchPointersRef.current.size !== 2) return;
    const [first, second] = [...touchPointersRef.current.values()];
    const rect = canvasRef.current.getBoundingClientRect();
    const midpoint = { x: (first.x + second.x) / 2 - rect.left, y: (first.y + second.y) / 2 - rect.top };
    pinchRef.current = {
      distance: Math.max(1, Math.hypot(second.x - first.x, second.y - first.y)),
      zoom,
      worldX: (midpoint.x - pan.x) / zoom,
      worldY: (midpoint.y - pan.y) / zoom,
    };
    dragRef.current = null;
    setDraftDrawing(null);
    setMarquee(null);
    for (const pointerId of touchPointersRef.current.keys()) canvasRef.current.setPointerCapture?.(pointerId);
    event.preventDefault();
  };

  const onNodePointerDown = (event, node) => {
    if (spaceHeld || event.button === 1 || event.button === 2 || tool === "pen" || tool === "hand") return;
    event.stopPropagation();
    if (tool === "annotate") { beginAnnotation(event.clientX, event.clientY); return; }
    setSelectedAnnotationId(null);
    if (publicView) return;
    setRotationModeId(null);
    const canConnect = nodeAllowsConnections(node);
    const clickedPort = event.target instanceof Element && event.target.classList.contains("node-port");
    if (clickedPort && !connectionSource) {
      const bounds = canvasRef.current.getBoundingClientRect();
      const sourceInfo = { nodeId: node.id, port: event.target.dataset.port || "auto" };
      setTool("connect");
      setConnectionSource(sourceInfo);
      setConnectionPreview({ x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom });
      setSelection([node.id]);
      setEdgeSelection([]);
      dragRef.current = { type: "connect", source: sourceInfo, startX: event.clientX, startY: event.clientY, moved: false };
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    if (tool === "connect" || connectionSource) {
      if (!canConnect) return;
      if (!connectionSource) {
        const bounds = canvasRef.current.getBoundingClientRect();
        const sourceInfo = { nodeId: node.id, port: "auto" };
        setConnectionSource(sourceInfo);
        setConnectionPreview({ x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom });
        setSelection([node.id]);
        dragRef.current = { type: "connect", source: sourceInfo, startX: event.clientX, startY: event.clientY, moved: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      } else if (connectionSource.nodeId !== node.id) {
        createConnection(connectionSource, node, clickedPort ? event.target.dataset.port || "auto" : "auto");
      }
      return;
    }
    setEdgeSelection([]);
    if (event.shiftKey && selection.includes(node.id)) {
      setSelection((current) => current.filter((id) => id !== node.id));
      return;
    }
    const preserveGroup = selection.includes(node.id);
    const groupedNodeIds = node.groupId ? document.nodes.filter((item) => item.groupId === node.groupId).map((item) => item.id) : [node.id];
    const groupedDrawingIds = node.groupId ? (document.drawings || []).filter((item) => item.groupId === node.groupId).map((item) => item.id) : [];
    const nextNodeIds = event.shiftKey ? [...new Set([...selection, ...groupedNodeIds])] : preserveGroup ? selection : groupedNodeIds;
    const nextDrawingIds = event.shiftKey ? [...new Set([...drawingSelection, ...groupedDrawingIds])] : preserveGroup ? drawingSelection : groupedDrawingIds;
    setSelection(nextNodeIds);
    setDrawingSelection(nextDrawingIds);
    startSelectionDrag(event, nextNodeIds, nextDrawingIds);
  };

  const onDrawingPointerDown = (event, drawing) => {
    if (publicView) return;
    event.preventDefault();
    setPenWidth(drawing.width || 2.4);
    setPenColor(drawing.color || "#3f4652");
    setPenStreamline(drawing.streamline ?? .65);
    setPenMode(drawing.mode || "pen");
    setEdgeSelection([]);
    setConnectionSource(null);
    if (event.shiftKey && drawingSelection.includes(drawing.id)) {
      setDrawingSelection((current) => current.filter((id) => id !== drawing.id));
      return;
    }
    const preserveGroup = drawingSelection.includes(drawing.id);
    const groupedDrawingIds = drawing.groupId ? (document.drawings || []).filter((item) => item.groupId === drawing.groupId).map((item) => item.id) : [drawing.id];
    const groupedNodeIds = drawing.groupId ? document.nodes.filter((item) => item.groupId === drawing.groupId).map((item) => item.id) : [];
    const nextDrawingIds = event.shiftKey ? [...new Set([...drawingSelection, ...groupedDrawingIds])] : preserveGroup ? drawingSelection : groupedDrawingIds;
    const nextNodeIds = event.shiftKey ? [...new Set([...selection, ...groupedNodeIds])] : preserveGroup ? selection : groupedNodeIds;
    setDrawingSelection(nextDrawingIds);
    setSelection(nextNodeIds);
    startSelectionDrag(event, nextNodeIds, nextDrawingIds);
  };

  const startElementResize = (corner, event) => {
    const node = selection.length === 1 ? document.nodes.find((item) => item.id === selection[0] && ["image", "text", "code", "checklist", "table", "document", "arrow", "icon", "link", "basic-shape"].includes(item.type)) : null;
    if (!node) return;
    event.preventDefault();
    event.stopPropagation();
    const size = nodeDimensions(node);
    const signX = corner.includes("left") ? -1 : 1;
    const signY = corner.includes("top") ? -1 : 1;
    dragRef.current = {
      type: "element-resize",
      id: node.id,
      elementType: node.type,
      signX,
      signY,
      width: size.width,
      height: size.height,
      startX: event.clientX,
      startY: event.clientY,
      rotation: Number(node.rotation || 0),
      shapeKind: node.shapeKind,
      widthOnly: node.type === "basic-shape" && node.shapeKind === "rectangle" && corner.startsWith("middle-"),
      originalY: node.y,
      centerX: node.x + size.width / 2,
      centerY: node.y + size.height / 2,
      anchorX: signX < 0 ? node.x + size.width : node.x,
      anchorY: signY < 0 ? node.y + size.height : node.y,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const startSelectionResize = (corner, event) => {
    if (!selectedBounds || (!selection.length && !drawingSelection.length)) return;
    event.preventDefault();
    event.stopPropagation();
    const signX = corner.includes("left") ? -1 : 1;
    const signY = corner.includes("top") ? -1 : 1;
    dragRef.current = {
      type: "selection-resize",
      signX,
      signY,
      bounds: { ...selectedBounds },
      anchorX: signX < 0 ? selectedBounds.x + selectedBounds.width : selectedBounds.x,
      anchorY: signY < 0 ? selectedBounds.y + selectedBounds.height : selectedBounds.y,
      nodes: document.nodes.filter((node) => selection.includes(node.id)).map((node) => ({ ...node, size: nodeDimensions(node) })),
      drawings: (document.drawings || []).filter((drawing) => drawingSelection.includes(drawing.id)).map((drawing) => ({ ...drawing, points: (drawing.points || []).map((point) => ({ ...point })) })),
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const startElementRotate = (corner, event) => {
    const node = selection.length === 1 ? document.nodes.find((item) => item.id === selection[0] && ["arrow", "basic-shape"].includes(item.type)) : null;
    if (!node) return;
    event.preventDefault();
    event.stopPropagation();
    const size = nodeDimensions(node);
    const bounds = canvasRef.current.getBoundingClientRect();
    const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
    const centerX = node.x + size.width / 2;
    const centerY = node.y + size.height / 2;
    const rotation = ((node.rotation || 0) % 360 + 360) % 360;
    dragRef.current = { type: "element-rotate", id: node.id, corner, centerX, centerY, initialRotation: rotation, initialPointerAngle: Math.atan2(point.y - centerY, point.x - centerX) };
    setRotationFeedback(rotation);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const startLineEndpointDrag = (side, event) => {
    const node = selection.length === 1 ? document.nodes.find((item) => item.id === selection[0] && isLineNode(item)) : null;
    if (!node) return;
    event.preventDefault();
    event.stopPropagation();
    const size = nodeDimensions(node);
    const endpoints = lineControlPoints(node);
    const lengthX = endpoints.end.x - endpoints.start.x;
    const lengthY = endpoints.end.y - endpoints.start.y;
    const length = Math.hypot(lengthX, lengthY);
    dragRef.current = {
      type: "line-endpoint",
      id: node.id,
      side,
      anchor: side === "left" ? endpoints.end : endpoints.start,
      axisX: length > 0 ? lengthX / length : 1,
      axisY: length > 0 ? lengthY / length : 0,
      height: size.height,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const startLineCurveDrag = (event) => {
    const node = selection.length === 1 ? document.nodes.find((item) => item.id === selection[0] && isLineNode(item)) : null;
    if (!node) return;
    event.preventDefault();
    event.stopPropagation();
    const size = nodeDimensions(node);
    const radians = Number(node.rotation || 0) * Math.PI / 180;
    dragRef.current = {
      type: "line-curve",
      id: node.id,
      centerX: node.x + size.width / 2,
      centerY: node.y + size.height / 2,
      normalX: -Math.sin(radians),
      normalY: Math.cos(radians),
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (event.pointerType === "touch" && touchPointersRef.current.has(event.pointerId)) {
      touchPointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pinchRef.current && touchPointersRef.current.size >= 2) {
        const [first, second] = [...touchPointersRef.current.values()];
        const rect = canvasRef.current.getBoundingClientRect();
        const midpoint = { x: (first.x + second.x) / 2 - rect.left, y: (first.y + second.y) / 2 - rect.top };
        const distance = Math.max(1, Math.hypot(second.x - first.x, second.y - first.y));
        const nextZoom = Math.min(1.8, Math.max(.35, pinchRef.current.zoom * distance / pinchRef.current.distance));
        setZoom(nextZoom);
        setPan({ x: midpoint.x - pinchRef.current.worldX * nextZoom, y: midpoint.y - pinchRef.current.worldY * nextZoom });
        event.preventDefault();
        return;
      }
    }
    if (dragRef.current?.type === "element-rotate") {
      const drag = dragRef.current;
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      const pointerAngle = Math.atan2(point.y - drag.centerY, point.x - drag.centerX);
      const rotation = ((drag.initialRotation + (pointerAngle - drag.initialPointerAngle) * 180 / Math.PI) % 360 + 360) % 360;
      const roundedRotation = Math.round(rotation);
      setRotationFeedback(roundedRotation);
      updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === drag.id ? { ...node, rotation: roundedRotation } : node) }));
      return;
    }
    if (dragRef.current?.type === "line-endpoint") {
      const drag = dragRef.current;
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      const pointerDeltaX = drag.side === "left" ? drag.anchor.x - point.x : point.x - drag.anchor.x;
      const pointerDeltaY = drag.side === "left" ? drag.anchor.y - point.y : point.y - drag.anchor.y;
      const pointerDistance = Math.hypot(pointerDeltaX, pointerDeltaY);
      const width = Math.max(24, Math.min(1600, pointerDistance));
      const axisX = pointerDistance < 1 ? drag.axisX : pointerDeltaX / pointerDistance;
      const axisY = pointerDistance < 1 ? drag.axisY : pointerDeltaY / pointerDistance;
      const from = drag.side === "left" ? { x: drag.anchor.x - axisX * width, y: drag.anchor.y - axisY * width } : drag.anchor;
      const to = drag.side === "left" ? drag.anchor : { x: drag.anchor.x + axisX * width, y: drag.anchor.y + axisY * width };
      const rotation = Math.atan2(axisY, axisX) * 180 / Math.PI;
      const centerX = (from.x + to.x) / 2;
      const centerY = (from.y + to.y) / 2;
      updateDocument((doc) => ({
        ...doc,
        nodes: doc.nodes.map((node) => node.id === drag.id ? { ...node, x: centerX - width / 2, y: centerY - drag.height / 2, width, height: drag.height, rotation } : node),
      }));
      return;
    }
    if (dragRef.current?.type === "line-curve") {
      const drag = dragRef.current;
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      let curve = 2 * ((point.x - drag.centerX) * drag.normalX + (point.y - drag.centerY) * drag.normalY);
      curve = Math.max(-1200, Math.min(1200, curve));
      if (Math.abs(curve) < 8) curve = 0;
      updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === drag.id ? { ...node, curve } : node) }));
      return;
    }
    if (dragRef.current?.type === "element-resize") {
      const drag = dragRef.current;
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      const extentX = (point.x - drag.anchorX) * drag.signX;
      const extentY = (point.y - drag.anchorY) * drag.signY;
      let width;
      let height;
      let x;
      let y;
      if (drag.widthOnly) {
        const maxWidth = drag.elementType === "basic-shape" && drag.shapeKind === "rectangle" ? 10000 : 1600;
        width = Math.max(48, Math.min(maxWidth, extentX));
        height = drag.height;
        x = drag.signX < 0 ? drag.anchorX - width : drag.anchorX;
        y = drag.originalY;
      } else if (drag.elementType === "arrow") {
        const radians = drag.rotation * Math.PI / 180;
        const axisX = Math.cos(radians);
        const axisY = Math.sin(radians);
        const pointerDelta = ((event.clientX - drag.startX) / zoom) * axisX + ((event.clientY - drag.startY) / zoom) * axisY;
        width = Math.max(80, Math.min(1600, drag.width + pointerDelta * drag.signX));
        height = drag.height;
        const fixedX = drag.centerX - axisX * drag.width * drag.signX / 2;
        const fixedY = drag.centerY - axisY * drag.width * drag.signX / 2;
        const nextCenterX = fixedX + axisX * width * drag.signX / 2;
        const nextCenterY = fixedY + axisY * width * drag.signX / 2;
        x = nextCenterX - width / 2;
        y = nextCenterY - height / 2;
      } else if (["image", "icon"].includes(drag.elementType) || (drag.elementType === "basic-shape" && ["circle", "square"].includes(drag.shapeKind))) {
        const projectedScale = (extentX * drag.width + extentY * drag.height) / (drag.width ** 2 + drag.height ** 2);
        const minimum = drag.elementType === "icon" ? 32 : drag.elementType === "basic-shape" ? 48 : 80;
        width = Math.max(minimum, Math.min(1600, drag.width * projectedScale));
        height = width * (drag.height / drag.width);
        x = drag.signX < 0 ? drag.anchorX - width : drag.anchorX;
        y = drag.signY < 0 ? drag.anchorY - height : drag.anchorY;
      } else {
        const minimumWidth = ["code", "checklist", "table", "document"].includes(drag.elementType) ? 220 : 80;
        const minimumHeight = ["code", "checklist", "table", "document"].includes(drag.elementType) ? 120 : 40;
        const maxWidth = drag.elementType === "basic-shape" && drag.shapeKind === "rectangle" ? 10000 : 1600;
        const maxHeight = drag.elementType === "basic-shape" && drag.shapeKind === "rectangle" ? 10000 : 1200;
        width = Math.max(minimumWidth, Math.min(maxWidth, extentX));
        height = Math.max(minimumHeight, Math.min(maxHeight, extentY));
        x = drag.signX < 0 ? drag.anchorX - width : drag.anchorX;
        y = drag.signY < 0 ? drag.anchorY - height : drag.anchorY;
      }
      updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === drag.id ? { ...node, x, y, width, ...(["text", "code", "checklist", "table", "document", "arrow", "icon", "link", "basic-shape"].includes(drag.elementType) ? { height } : {}), ...(drag.elementType === "text" ? { textFit: "free" } : {}) } : node) }));
      return;
    }
    if (dragRef.current?.type === "selection-resize") {
      const drag = dragRef.current;
      const canvasBounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - canvasBounds.left - pan.x) / zoom, y: (event.clientY - canvasBounds.top - pan.y) / zoom };
      const width = Math.max(40, Math.abs(point.x - drag.anchorX));
      const height = Math.max(40, Math.abs(point.y - drag.anchorY));
      const nextX = drag.signX < 0 ? drag.anchorX - width : drag.anchorX;
      const nextY = drag.signY < 0 ? drag.anchorY - height : drag.anchorY;
      const scaleX = width / drag.bounds.width;
      const scaleY = height / drag.bounds.height;
      const nodeOrigins = Object.fromEntries(drag.nodes.map((node) => [node.id, node]));
      const drawingOrigins = Object.fromEntries(drag.drawings.map((drawing) => [drawing.id, drawing]));
      updateDocument((doc) => ({
        ...doc,
        nodes: doc.nodes.map((node) => {
          const origin = nodeOrigins[node.id];
          if (!origin) return node;
          return { ...node, x: nextX + (origin.x - drag.bounds.x) * scaleX, y: nextY + (origin.y - drag.bounds.y) * scaleY, width: Math.max(32, origin.size.width * scaleX), height: Math.max(32, origin.size.height * scaleY), ...(node.type === "text" ? { textFit: "free" } : {}) };
        }),
        drawings: (doc.drawings || []).map((drawing) => {
          const origin = drawingOrigins[drawing.id];
          if (!origin) return drawing;
          return { ...drawing, width: Math.max(.5, (origin.width || 2.4) * Math.sqrt(scaleX * scaleY)), points: origin.points.map((sourcePoint) => ({ ...sourcePoint, x: nextX + (sourcePoint.x - drag.bounds.x) * scaleX, y: nextY + (sourcePoint.y - drag.bounds.y) * scaleY })) };
        }),
      }));
      return;
    }
    if (draftDrawing) {
      const bounds = canvasRef.current.getBoundingClientRect();
      let point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom, pressure: event.pressure || .5 };
      if (event.shiftKey) point = snapDrawingPoint(draftDrawing.points[0], point);
      setDraftDrawing((current) => event.shiftKey ? { ...current, points: [current.points[0], point] } : { ...current, points: [...current.points, point] });
      return;
    }
    if (dragRef.current?.type === "marquee") {
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      const drag = dragRef.current;
      const area = { minX: Math.min(drag.start.x, point.x), minY: Math.min(drag.start.y, point.y), maxX: Math.max(drag.start.x, point.x), maxY: Math.max(drag.start.y, point.y) };
      setMarquee({ x: area.minX, y: area.minY, width: area.maxX - area.minX, height: area.maxY - area.minY });
      const nodeIds = document.nodes.filter((node) => !collapsedNodeIds.has(node.id) && rectIntersects(area, nodeBounds(node))).map((node) => node.id);
      const drawingIds = (document.drawings || []).filter((drawing) => { const box = drawingBounds(drawing); return box && rectIntersects(area, box); }).map((drawing) => drawing.id);
      setSelection([...new Set([...drag.baseNodeIds, ...nodeIds])]);
      setDrawingSelection([...new Set([...drag.baseDrawingIds, ...drawingIds])]);
      return;
    }
    if (dragRef.current?.type === "annotation") {
      const drag = dragRef.current;
      const dx = (event.clientX - drag.startX) / zoom;
      const dy = (event.clientY - drag.startY) / zoom;
      setDocument((doc) => syncActivePage({ ...doc, annotations: (doc.annotations || []).map((item) => item.id === drag.id ? { ...item, x: drag.annotationX + dx, y: drag.annotationY + dy } : item) }));
      return;
    }
    if (dragRef.current?.type === "edge-bend") {
      const drag = dragRef.current;
      const bounds = canvasRef.current.getBoundingClientRect();
      const point = { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom };
      updateDocument((doc) => ({ ...doc, edges: doc.edges.map((edge) => edge.id === drag.edgeId ? { ...edge, routing: "orthogonal", bendAxis: drag.axis, ...(drag.axis === "y" ? { bendY: point.y } : { bendX: point.x }) } : edge) }));
      return;
    }
    if (dragRef.current?.type === "reconnect") {
      const bounds = canvasRef.current.getBoundingClientRect();
      setReconnectPreview((current) => current ? { ...current, point: { x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom } } : current);
      const hitElement = window.document.elementFromPoint(event.clientX, event.clientY);
      const hoveredNode = hitElement?.closest?.("[data-node-id]");
      const edge = document.edges.find((item) => item.id === dragRef.current.edgeId);
      const blockedId = dragRef.current.side === "target" ? edge?.source : edge?.target;
      const hoveredId = hoveredNode?.dataset.nodeId;
      const hoveredCanvasNode = hoveredId ? document.nodes.find((node) => node.id === hoveredId) : null;
      const validTarget = hoveredId && hoveredId !== blockedId && nodeAllowsConnections(hoveredCanvasNode);
      setConnectionTargetId(validTarget ? hoveredId : null);
      setConnectionTargetPort(validTarget ? hitElement?.closest?.(".node-port")?.dataset.port || "auto" : null);
      return;
    }
    if (connectionSource) {
      const bounds = canvasRef.current.getBoundingClientRect();
      setConnectionPreview({ x: (event.clientX - bounds.left - pan.x) / zoom, y: (event.clientY - bounds.top - pan.y) / zoom });
      const hitElement = window.document.elementFromPoint(event.clientX, event.clientY);
      const hoveredNode = hitElement?.closest?.("[data-node-id]");
      const hoveredId = hoveredNode?.dataset.nodeId;
      const hoveredCanvasNode = hoveredId ? document.nodes.find((node) => node.id === hoveredId) : null;
      const validTarget = hoveredId && hoveredId !== connectionSource.nodeId && nodeAllowsConnections(hoveredCanvasNode);
      setConnectionTargetId(validTarget ? hoveredId : null);
      setConnectionTargetPort(validTarget ? hitElement?.closest?.(".node-port")?.dataset.port || "auto" : null);
      if (dragRef.current?.type === "connect" && Math.hypot(event.clientX - dragRef.current.startX, event.clientY - dragRef.current.startY) > 4) dragRef.current.moved = true;
    }
    const drag = dragRef.current;
    if (!drag) return;
    if (drag.type === "pan") setPan({ x: drag.panX + event.clientX - drag.startX, y: drag.panY + event.clientY - drag.startY });
    if (drag.type === "selection") {
      const dx = (event.clientX - drag.startX) / zoom;
      const dy = (event.clientY - drag.startY) / zoom;
      const nodeOrigins = Object.fromEntries(drag.nodes.map((node) => [node.id, node]));
      const drawingOrigins = Object.fromEntries(drag.drawings.map((drawing) => [drawing.id, drawing]));
      updateDocument((doc) => ({ ...doc,
        nodes: doc.nodes.map((node) => nodeOrigins[node.id] ? { ...node, x: nodeOrigins[node.id].x + dx, y: nodeOrigins[node.id].y + dy } : node),
        drawings: (doc.drawings || []).map((drawing) => drawingOrigins[drawing.id] ? { ...drawing, points: drawingOrigins[drawing.id].points.map((point) => ({ x: point.x + dx, y: point.y + dy })) } : drawing),
      }));
    }
  };

  const endDrag = (event) => {
    if (event?.pointerType === "touch") {
      const wasPinching = Boolean(pinchRef.current);
      touchPointersRef.current.delete(event.pointerId);
      if (wasPinching) {
        pinchRef.current = null;
        dragRef.current = null;
        setDraftDrawing(null);
        setMarquee(null);
        return;
      }
    }
    const drag = dragRef.current;
    if (drag?.type === "element-rotate") {
      setRotationFeedback(null);
      setRotationModeId(null);
      dragRef.current = null;
      return;
    }
    if (drag?.type === "marquee") {
      setMarquee(null);
      dragRef.current = null;
      return;
    }
    if (drag?.type === "annotation") {
      const annotation = (document.annotations || []).find((item) => item.id === drag.id);
      if (annotation) {
        if (isPublicLink) apiRequest("annotation", { slug: document.slug, pageId: document.activePageId, annotationId: drag.id, operation: "move", x: annotation.x, y: annotation.y, token: annotationTokens()[drag.id] }).catch(() => setDocument((doc) => syncActivePage({ ...doc, annotations: (doc.annotations || []).map((item) => item.id === drag.id ? { ...item, x: drag.annotationX, y: drag.annotationY } : item) })));
        else updateDocument((doc) => doc);
      }
      dragRef.current = null;
      return;
    }
    if (drag?.type === "reconnect") {
      const edge = document.edges.find((item) => item.id === drag.edgeId);
      const hitElement = event?.type !== "pointercancel" ? window.document.elementFromPoint(event.clientX, event.clientY) : null;
      const targetElement = hitElement?.closest?.("[data-node-id]");
      const droppedNode = targetElement ? document.nodes.find((node) => node.id === targetElement.dataset.nodeId) : null;
      const droppedPort = hitElement?.closest?.(".node-port")?.dataset.port || "auto";
      const blockedId = drag.side === "target" ? edge?.source : edge?.target;
      if (edge && droppedNode && droppedNode.id !== blockedId && nodeAllowsConnections(droppedNode)) {
        const sourceId = drag.side === "source" ? droppedNode.id : edge.source;
        const targetId = drag.side === "target" ? droppedNode.id : edge.target;
        const sourceNode = document.nodes.find((node) => node.id === sourceId);
        const targetNode = document.nodes.find((node) => node.id === targetId);
        updateDocument((doc) => ({ ...doc, edges: doc.edges.map((item) => item.id === edge.id ? { ...item, source: sourceId, target: targetId, sourcePort: drag.side === "source" ? droppedPort : item.sourcePort, targetPort: drag.side === "target" ? droppedPort : item.targetPort, routing: sourceNode?.shape || targetNode?.shape ? "orthogonal" : undefined } : item) }));
      }
      setReconnectPreview(null);
      setConnectionTargetId(null);
      setConnectionTargetPort(null);
      dragRef.current = null;
      return;
    }
    if (drag?.type === "connect") {
      const hitElement = event?.type !== "pointercancel" ? window.document.elementFromPoint(event.clientX, event.clientY) : null;
      const targetElement = hitElement?.closest?.("[data-node-id]");
      const targetNode = targetElement ? document.nodes.find((node) => node.id === targetElement.dataset.nodeId) : null;
      const targetPort = hitElement?.closest?.(".node-port")?.dataset.port || connectionTargetPort || "auto";
      const connected = targetNode ? createConnection(drag.source, targetNode, targetPort) : false;
      if (!connected && (drag.moved || event?.type === "pointercancel")) {
        setConnectionSource(null);
        setTool("select");
      }
      setConnectionTargetId(null);
      setConnectionTargetPort(null);
      dragRef.current = null;
      return;
    }
    if (draftDrawing?.points.length > 1) {
      const completed = draftDrawing;
      updateDocument((doc) => ({ ...doc, drawings: [...(doc.drawings || []), completed] }));
      setDrawingSelection([completed.id]);
    }
    setDraftDrawing(null);
    dragRef.current = null;
  };

  const onWheel = (event) => {
    if (event.target instanceof Element && event.target.closest(".icon-grid, .replacement-icon-grid")) return;
    event.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const nextZoom = Math.min(1.8, Math.max(.35, zoom * (event.deltaY > 0 ? .92 : 1.08)));
    const mx = event.clientX - rect.left;
    const my = event.clientY - rect.top;
    setPan({ x: mx - ((mx - pan.x) / zoom) * nextZoom, y: my - ((my - pan.y) / zoom) * nextZoom });
    setZoom(nextZoom);
  };

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const wheelHandler = (e) => {
      if (e.target instanceof Element && e.target.closest(".icon-grid, .replacement-icon-grid")) return;
      // Prevent browser pinch-to-zoom (ctrl+touchpad) and handle it on the canvas
      if (e.ctrlKey) {
        e.preventDefault();
        onWheel(e);
      }
    };
    el.addEventListener("wheel", wheelHandler, { passive: false });
    return () => el.removeEventListener("wheel", wheelHandler, { passive: false });
  }, [canvasRef, zoom, pan]);

  const zoomAtCenter = useCallback((nextValue) => {
    const nextZoom = Math.min(2, Math.max(.35, nextValue));
    const width = canvasRef.current?.clientWidth || 900;
    const height = canvasRef.current?.clientHeight || 700;
    const cx = width / 2;
    const cy = height / 2;
    setPan((current) => ({ x: cx - ((cx - current.x) / zoom) * nextZoom, y: cy - ((cy - current.y) / zoom) * nextZoom }));
    setZoom(nextZoom);
  }, [zoom]);

  const zoomToBounds = useCallback((bounds) => {
    if (!bounds) return;
    const width = canvasRef.current?.clientWidth || 900;
    const height = canvasRef.current?.clientHeight || 700;
    const boundsWidth = Math.max(1, bounds.width ?? bounds.maxX - bounds.minX);
    const boundsHeight = Math.max(1, bounds.height ?? bounds.maxY - bounds.minY);
    const minX = bounds.x ?? bounds.minX;
    const minY = bounds.y ?? bounds.minY;
    const nextZoom = Math.min(2, Math.max(.35, Math.min((width - 140) / boundsWidth, (height - 140) / boundsHeight)));
    setZoom(nextZoom);
    setPan({ x: width / 2 - (minX + boundsWidth / 2) * nextZoom, y: height / 2 - (minY + boundsHeight / 2) * nextZoom });
    setZoomMenuOpen(false);
  }, []);

  const zoomToContent = useCallback(() => {
    const bounds = selectedElementsBounds(document.nodes.filter((node) => !collapsedNodeIds.has(node.id)), document.drawings || []);
    zoomToBounds(bounds);
  }, [collapsedNodeIds, document.drawings, document.nodes, zoomToBounds]);

  useEffect(() => {
    if (!embedMode) return undefined;
    const frame = requestAnimationFrame(() => zoomToContent());
    return () => cancelAnimationFrame(frame);
  }, [embedMode, document.activePageId, zoomToContent]);

  useEffect(() => {
    const onNumberZoom = (event) => {
      if (tool !== "select" || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (!["0", "1", "2", "5", "7"].includes(event.key)) return;
      const activeElement = window.document.activeElement;
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(activeElement?.tagName) || activeElement?.isContentEditable;
      const overlayOpen = commandPaletteOpen || flowGeneratorOpen || editingNode || editingEdge || exportOpen || shareOpen || shortcutsOpen || linkOpen || imageSourceOpen || pendingAnnotation || guestWelcomeOpen;
      if (isTyping || overlayOpen) return;
      event.preventDefault();
      if (event.key === "1") zoomToContent();
      else if (event.key === "2") { if (selectedBounds) zoomToBounds(selectedBounds); }
      else zoomAtCenter({ "0": 1, "5": .5, "7": .7 }[event.key]);
    };
    window.addEventListener("keydown", onNumberZoom);
    return () => window.removeEventListener("keydown", onNumberZoom);
  }, [commandPaletteOpen, editingEdge, editingNode, exportOpen, flowGeneratorOpen, guestWelcomeOpen, imageSourceOpen, linkOpen, pendingAnnotation, selectedBounds, shareOpen, shortcutsOpen, tool, zoomAtCenter, zoomToBounds, zoomToContent]);

  const deleteSelection = useCallback(() => {
    if ((!selection.length && !edgeSelection.length && !drawingSelection.length) || publicView) return;
    const count = selection.length + edgeSelection.length + drawingSelection.length;
    updateDocument((doc) => ({ ...doc, nodes: doc.nodes.filter((node) => !selection.includes(node.id)), edges: doc.edges.filter((edge) => !edgeSelection.includes(edge.id) && !selection.includes(edge.source) && !selection.includes(edge.target)), drawings: (doc.drawings || []).filter((drawing) => !drawingSelection.includes(drawing.id)) }));
    setSelection([]);
    setEdgeSelection([]);
    setDrawingSelection([]);
    showFeedback("deleted", count);
  }, [drawingSelection, edgeSelection, publicView, selection, showFeedback, updateDocument]);

  const hideSelectedConnection = () => {
    if (!edgeSelection.length || publicView) return;
    updateDocument((doc) => ({ ...doc, edges: doc.edges.map((edge) => edgeSelection.includes(edge.id) ? { ...edge, hidden: true, hiddenNodeId: edge.target } : edge) }));
    setEdgeSelection([]);
  };

  const showHiddenConnections = (nodeId) => {
    const reveal = (doc) => ({ ...doc, edges: doc.edges.map((edge) => {
      const belongsToBranch = edge.hiddenByRoot === nodeId;
      const touchesNode = edge.source === nodeId || edge.target === nodeId;
      if ((!belongsToBranch && !touchesNode) || !edge.hidden) return edge;
      const { hiddenNodeId: _hiddenNodeId, hiddenByRoot: _hiddenByRoot, ...visibleEdge } = edge;
      return { ...visibleEdge, hidden: false };
    }) });
    if (publicView) setDocument(reveal);
    else updateDocument(reveal);
  };

  const hideNodeConnections = (nodeId) => updateDocument((doc) => {
    const branchEdgeIds = new Set();
    const visitedNodes = new Set([nodeId]);
    const pendingNodes = [nodeId];
    while (pendingNodes.length) {
      const sourceId = pendingNodes.shift();
      doc.edges.filter((edge) => edge.source === sourceId && edge.target !== nodeId).forEach((edge) => {
        branchEdgeIds.add(edge.id);
        if (!visitedNodes.has(edge.target)) {
          visitedNodes.add(edge.target);
          pendingNodes.push(edge.target);
        }
      });
    }
    if (!branchEdgeIds.size) {
      doc.edges.filter((edge) => edge.source === nodeId || edge.target === nodeId).forEach((edge) => branchEdgeIds.add(edge.id));
    }
    return { ...doc, edges: doc.edges.map((edge) => {
      if (!branchEdgeIds.has(edge.id)) return edge;
      const hiddenNodeId = edge.source === nodeId || visitedNodes.has(edge.source) ? edge.target : edge.source;
      return { ...edge, hidden: true, hiddenNodeId, hiddenByRoot: nodeId };
    }) };
  });

  const changeDrawingWidth = (width) => {
    setPenWidth(width);
    if (!drawingSelection.length) return;
    updateDocument((doc) => ({ ...doc, drawings: (doc.drawings || []).map((drawing) => drawingSelection.includes(drawing.id) ? { ...drawing, width } : drawing) }));
  };

  const changeDrawingColor = (color) => {
    setPenColor(color);
    if (!drawingSelection.length) return;
    updateDocument((doc) => ({ ...doc, drawings: (doc.drawings || []).map((drawing) => drawingSelection.includes(drawing.id) ? { ...drawing, color } : drawing) }));
  };

  const changeDrawingStreamline = (streamline) => {
    setPenStreamline(streamline);
    if (!drawingSelection.length) return;
    updateDocument((doc) => ({ ...doc, drawings: (doc.drawings || []).map((drawing) => drawingSelection.includes(drawing.id) ? { ...drawing, streamline } : drawing) }));
  };

  const changeDrawingMode = (mode) => {
    setPenMode(mode);
    const width = mode === "highlighter" ? 14 : 2.4;
    const color = mode === "highlighter" ? "#ffd84a" : "#3f4652";
    setPenWidth(width);
    setPenColor(color);
    if (!drawingSelection.length) return;
    updateDocument((doc) => ({ ...doc, drawings: (doc.drawings || []).map((drawing) => drawingSelection.includes(drawing.id) ? { ...drawing, mode, width, color } : drawing) }));
  };

  const changeStacking = useCallback((direction, target = null) => {
    if (publicView) return;
    const nodeIds = new Set(target?.nodeIds || selection);
    const drawingIds = new Set(target?.drawingIds || drawingSelection);
    if (!nodeIds.size && !drawingIds.size) return;
    const reorder = (items, ids) => {
      const chosen = items.filter((item) => ids.has(item.id));
      const rest = items.filter((item) => !ids.has(item.id));
      return direction === "front" ? [...rest, ...chosen] : [...chosen, ...rest];
    };
    updateDocument((doc) => ({
      ...doc,
      nodes: reorder(doc.nodes.map((node) => nodeIds.has(node.id) ? { ...node, stackLevel: direction } : node), nodeIds),
      drawings: reorder((doc.drawings || []).map((drawing) => drawingIds.has(drawing.id) ? { ...drawing, stackLevel: direction } : drawing), drawingIds),
    }));
    setContextMenu(null);
  }, [drawingSelection, publicView, selection, updateDocument]);

  const arrangeSelectionByVisualColour = useCallback(async (target) => {
    if (publicView) return;
    const nodeIds = new Set(target?.nodeIds || selection);
    const nodes = document.nodes.filter((node) => nodeIds.has(node.id) && (node.type === "image" || node.type === "link"));
    if (nodes.length < 2 || nodes.length !== nodeIds.size) return;
    setContextMenu(null);

    const sampled = await mapWithConcurrency(nodes, 4, async (node, originalIndex) => {
      const sources = node.type === "image" ? [node.imageData] : [node.thumbnail, ...(node.thumbnailFallbacks || [])];
      if (node.type === "link" && (node.linkDisplay === "embed" || node.thumbnailKind === "favicon")) {
        try {
          const preview = await apiRequest("link-preview", { url: node.linkUrl });
          sources.unshift(preview.image, preview.icon);
        } catch { /* Retain the stored thumbnail or stable fallback order. */ }
      }
      let colour = null;
      for (const source of sources.filter(Boolean)) {
        colour = await sampleImageVisualColour(source);
        if (colour) break;
      }
      return { node, colour: colour || node.visualSortColour || null, originalIndex };
    });

    const ordered = sampled.sort((a, b) => {
      if (!a.colour && !b.colour) return a.originalIndex - b.originalIndex;
      if (!a.colour) return 1;
      if (!b.colour) return -1;
      const aNeutral = a.colour.saturation < .12;
      const bNeutral = b.colour.saturation < .12;
      if (aNeutral !== bNeutral) return aNeutral ? 1 : -1;
      return aNeutral
        ? a.colour.lightness - b.colour.lightness
        : a.colour.hue - b.colour.hue || b.colour.saturation - a.colour.saturation || a.colour.lightness - b.colour.lightness;
    });

    const sizes = ordered.map(({ node }) => nodeDimensions(node));
    const sortedWidths = sizes.map((size) => size.width).sort((a, b) => a - b);
    const columnWidth = Math.max(220, Math.min(320, sortedWidths[Math.floor(sortedWidths.length / 2)] || 280));
    const columnCount = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(ordered.length))));
    const gap = 24;
    const anchorX = Math.min(...nodes.map((node) => node.x));
    const anchorY = Math.min(...nodes.map((node) => node.y));
    const columnHeights = Array(columnCount).fill(0);
    const layout = new Map();
    ordered.forEach(({ node, colour }) => {
      const size = nodeDimensions(node);
      const column = columnHeights.indexOf(Math.min(...columnHeights));
      const height = Math.max(1, Math.round(columnWidth / Math.max(.01, size.width / size.height)));
      layout.set(node.id, {
        x: anchorX + column * (columnWidth + gap),
        y: anchorY + columnHeights[column],
        width: columnWidth,
        height,
        ...(colour ? { visualSortColour: colour } : {}),
      });
      columnHeights[column] += height + gap;
    });

    updateDocument((doc) => ({
      ...doc,
      nodes: doc.nodes.map((node) => layout.has(node.id) ? { ...node, ...layout.get(node.id) } : node),
    }));
    showFeedback("arranged", nodes.length);
  }, [document.nodes, publicView, selection, showFeedback, updateDocument]);

  const groupSelection = useCallback((target = null) => {
    if (publicView) return;
    const nodeIds = target?.nodeIds || selection;
    const drawingIds = target?.drawingIds || drawingSelection;
    if (nodeIds.length + drawingIds.length < 2) return;
    const groupId = uid("group");
    updateDocument((doc) => ({
      ...doc,
      nodes: doc.nodes.map((node) => nodeIds.includes(node.id) ? { ...node, groupId } : node),
      drawings: (doc.drawings || []).map((drawing) => drawingIds.includes(drawing.id) ? { ...drawing, groupId } : drawing),
    }));
    setContextMenu(null);
    showFeedback("grouped", nodeIds.length + drawingIds.length);
  }, [drawingSelection, publicView, selection, showFeedback, updateDocument]);

  const ungroupSelection = useCallback((target = null) => {
    if (publicView) return;
    const nodeIds = target?.nodeIds || selection;
    const drawingIds = target?.drawingIds || drawingSelection;
    const groupIds = new Set([
      ...document.nodes.filter((node) => nodeIds.includes(node.id)).map((node) => node.groupId),
      ...(document.drawings || []).filter((drawing) => drawingIds.includes(drawing.id)).map((drawing) => drawing.groupId),
    ].filter(Boolean));
    if (!groupIds.size) return;
    updateDocument((doc) => ({
      ...doc,
      nodes: doc.nodes.map((node) => groupIds.has(node.groupId) ? { ...node, groupId: undefined } : node),
      drawings: (doc.drawings || []).map((drawing) => groupIds.has(drawing.groupId) ? { ...drawing, groupId: undefined } : drawing),
    }));
    setContextMenu(null);
    showFeedback("ungrouped", nodeIds.length + drawingIds.length);
  }, [document.drawings, document.nodes, drawingSelection, publicView, selection, showFeedback, updateDocument]);

  const openNodeContextMenu = (event, node) => {
    if (publicView) return;
    event.preventDefault();
    event.stopPropagation();
    const keepGroup = selection.includes(node.id);
    const nodeIds = keepGroup ? selection : [node.id];
    const drawingIds = keepGroup ? drawingSelection : [];
    if (keepGroup && nodeIds.length + drawingIds.length > 1) {
      setAlignToolbarHiddenByEscape(false);
    }
    if (!keepGroup) { setSelection([node.id]); setDrawingSelection([]); setEdgeSelection([]); }
    const bounds = canvasRef.current?.getBoundingClientRect();
    setContextMenu({ x: Math.max(8, Math.min((bounds?.width || 900) - 224, event.clientX - (bounds?.left || 0))), y: Math.max(8, Math.min((bounds?.height || 700) - 326, event.clientY - (bounds?.top || 0))), nodeIds, drawingIds, rotateNodeId: ["arrow", "basic-shape"].includes(node.type) && !isLineNode(node) ? node.id : null, rotateLabel: "Rotate shape" });
  };

  const openDrawingContextMenu = (event, drawing) => {
    if (publicView) return;
    event.preventDefault();
    event.stopPropagation();
    const keepGroup = drawingSelection.includes(drawing.id);
    const drawingIds = keepGroup ? drawingSelection : [drawing.id];
    const nodeIds = keepGroup ? selection : [];
    if (keepGroup && nodeIds.length + drawingIds.length > 1) {
      setAlignToolbarHiddenByEscape(false);
    }
    if (!keepGroup) { setDrawingSelection([drawing.id]); setSelection([]); setEdgeSelection([]); }
    const bounds = canvasRef.current?.getBoundingClientRect();
    setContextMenu({ x: Math.max(8, Math.min((bounds?.width || 900) - 224, event.clientX - (bounds?.left || 0))), y: Math.max(8, Math.min((bounds?.height || 700) - 326, event.clientY - (bounds?.top || 0))), nodeIds, drawingIds });
  };

  const selectionPayload = useCallback(() => {
    const nodeIds = new Set(selection);
    const nodes = document.nodes.filter((node) => nodeIds.has(node.id));
    const drawings = (document.drawings || []).filter((drawing) => drawingSelection.includes(drawing.id));
    const edges = document.edges.filter((edge) => nodeIds.has(edge.source) && nodeIds.has(edge.target));
    return nodes.length || drawings.length ? { type: "mymind-elements", version: 1, nodes, drawings, edges } : null;
  }, [document.drawings, document.edges, document.nodes, drawingSelection, selection]);

  const pasteElements = useCallback((payload, offset = 32) => {
    if (publicView || payload?.type !== "mymind-elements") return false;
    const nodeMap = new Map();
    const nodes = (payload.nodes || []).map((node) => { const id = uid("node"); nodeMap.set(node.id, id); return { ...node, id, x: Number(node.x || 0) + offset, y: Number(node.y || 0) + offset }; });
    const drawings = (payload.drawings || []).map((drawing) => ({ ...drawing, id: uid("drawing"), points: (drawing.points || []).map((point) => ({ x: point.x + offset, y: point.y + offset })) }));
    const edges = (payload.edges || []).flatMap((edge) => nodeMap.has(edge.source) && nodeMap.has(edge.target) ? [{ ...edge, id: uid("edge"), source: nodeMap.get(edge.source), target: nodeMap.get(edge.target) }] : []);
    if (!nodes.length && !drawings.length) return false;
    updateDocument((doc) => ({ ...doc, nodes: [...doc.nodes, ...nodes], edges: [...doc.edges, ...edges], drawings: [...(doc.drawings || []), ...drawings] }));
    setSelection(nodes.map((node) => node.id));
    setDrawingSelection(drawings.map((drawing) => drawing.id));
    setEdgeSelection([]);
    return true;
  }, [publicView, updateDocument]);

  const duplicateSelection = useCallback(() => {
    const payload = selectionPayload();
    if (payload && pasteElements(payload, 32)) showFeedback("duplicated", (payload.nodes || []).length + (payload.drawings || []).length);
  }, [pasteElements, selectionPayload, showFeedback]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPagesOpen(false);
        setNodeMenu(false);
        setShapeMenuOpen(false);
        setZoomMenuOpen(false);
        setCommandPaletteOpen((open) => !open);
        return;
      }
      if (commandPaletteOpen) return;
      if (event.key === "Escape" && (nodeToolbarMenu || edgeToolbarMenu)) {
        event.preventDefault();
        setNodeToolbarMenu(null);
        setEdgeToolbarMenu(null);
      }
      if ((event.key === "Backspace" || event.key === "Delete") && !["INPUT", "TEXTAREA"].includes(window.document.activeElement?.tagName)) deleteSelection();
      if ((event.metaKey || event.ctrlKey) && event.key === "0") { event.preventDefault(); setPan({ x: 80, y: 90 }); setZoom(.9); }
      const modalOpen = editingNode || editingEdge || exportOpen || flowGeneratorOpen || shareOpen || shortcutsOpen || linkOpen || imageSourceOpen || pendingAnnotation;
      const activeTag = window.document.activeElement?.tagName;
      const escapeWithinCanvas = event.target instanceof Element && Boolean(event.target.closest(".canvas"));
      if (event.key === "Escape" && !publicView && (!modalOpen || escapeWithinCanvas)) {
        event.preventDefault();
        setEditingNode(null);
        setEditingEdge(null);
        setSelection([]);
        setDrawingSelection([]);
        setEdgeSelection([]);
        setConnectionSource(null);
        setSelectedAnnotationId(null);
        setContextMenu(null);
        setNodeToolbarMenu(null);
        setEdgeToolbarMenu(null);
        setAlignToolbarHiddenByEscape(true);
        setRotationModeId(null);
        setPagesOpen(false);
        setNodeMenu(false);
        setShapeMenuOpen(false);
        setIconBrowserOpen(false);
        setMobileToolsOpen(false);
        setMobileInsertOpen(false);
        setTool("select");
        return;
      }
      const selectedSource = selection.length === 1 ? selection[0] : (document.nodes.length === 1 ? document.nodes[0].id : null);
      if (event.key === "Tab" && selectedSource && !publicView && !modalOpen && !["INPUT", "TEXTAREA", "BUTTON", "SELECT"].includes(activeTag)) {
        event.preventDefault();
        addConnectedNode(selectedSource);
      }
      if (event.key === "Escape" && connectionSource) {
        setConnectionSource(null);
        setTool("select");
      }
      if (event.key === "Escape" && tool === "annotate" && !pendingAnnotation) setTool("select");
      if (event.key === "Escape" && tool === "pen" && !modalOpen) setTool("select");
      if (event.key === "Escape") {
        setAlignToolbarHiddenByEscape(true);
        setContextMenu(null);
        setRotationModeId(null);
        setSelectedAnnotationId(null);
        setPagesOpen(false);
        setNodeMenu(false);
        setShapeMenuOpen(false);
        setIconBrowserOpen(false);
        setMobileToolsOpen(false);
        setMobileInsertOpen(false);
      }
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(activeTag) || window.document.activeElement?.isContentEditable;
      if (!publicView && !modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        applyHistory(event.shiftKey ? "redo" : "undo");
      }
      if (!publicView && !modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && (event.key.toLowerCase() === "x" || event.key.toLowerCase() === "y")) {
        event.preventDefault();
        applyHistory("redo");
      }
      if (!modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && (event.key === "+" || event.key === "=" || event.key === "-")) {
        event.preventDefault();
        zoomAtCenter(event.key === "-" ? zoom - .1 : zoom + .1);
      }
      if (!modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && ["1", "5", "7"].includes(event.key)) {
        event.preventDefault();
        const m = { "1": 1, "5": .5, "7": .7 };
        zoomAtCenter(m[event.key]);
      }
      if (!publicView && !modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "d") { event.preventDefault(); duplicateSelection(); }
      if (!publicView && !modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "a") {
        event.preventDefault();
        setSelection(document.nodes.filter((node) => !collapsedNodeIds.has(node.id)).map((node) => node.id));
        setDrawingSelection((document.drawings || []).map((drawing) => drawing.id));
        setEdgeSelection([]);
        setSelectedAnnotationId(null);
      }
      if (!publicView && !modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "g") {
        event.preventDefault();
        if (event.shiftKey) ungroupSelection();
        else groupSelection();
      }
      if (!publicView && !modalOpen && !isTyping && (event.metaKey || event.ctrlKey) && (event.key === "[" || event.key === "]")) {
        event.preventDefault();
        changeStacking(event.key === "]" ? "front" : "back");
      }
      if (event.key === " " && !modalOpen && !isTyping) {
        event.preventDefault();
        setSpaceHeld(true);
      }
      if (!modalOpen && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        setTool("annotate");
        setConnectionSource(null);
      }
      if (publicView && !modalOpen && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey && ["v", "h"].includes(event.key.toLowerCase())) {
        event.preventDefault();
        setPagesOpen(false);
        setTool(event.key.toLowerCase() === "h" ? "hand" : "select");
      }
      if (!publicView && !modalOpen && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const shortcut = event.key.toLowerCase();
        if (["v", "h", "l", "n", "t", "p", "d", "k", "s", "i"].includes(shortcut)) {
          event.preventDefault();
          setPagesOpen(false);
          setNodeMenu(false);
          setShapeMenuOpen(false);
        }
        if (shortcut === "v") { setTool("select"); setConnectionSource(null); }
        if (shortcut === "h") { setTool("hand"); setConnectionSource(null); }
        if (shortcut === "l") { setTool("connect"); setConnectionSource(null); }
        if (shortcut === "n") addNode("idea");
        if (shortcut === "t") addTextNode();
        if (shortcut === "p") setImageSourceOpen(true);
        if (shortcut === "d") { setTool("pen"); setConnectionSource(null); }
        if (shortcut === "k") setLinkOpen(true);
        if (shortcut === "s") setShapeMenuOpen(true);
        if (shortcut === "i") setIconBrowserOpen(true);
        if (shortcut === "?") { event.preventDefault(); setShortcutsOpen(true); }
      }
    };
    const onKeyUp = (event) => { if (event.key === " ") setSpaceHeld(false); };
    const onBlur = () => setSpaceHeld(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [addConnectedNode, addNode, addTextNode, applyHistory, changeStacking, collapsedNodeIds, commandPaletteOpen, connectionSource, deleteSelection, document.drawings, document.nodes, duplicateSelection, edgeToolbarMenu, editingEdge, editingNode, exportOpen, flowGeneratorOpen, groupSelection, imageSourceOpen, linkOpen, nodeToolbarMenu, pendingAnnotation, publicView, selection, shareOpen, shortcutsOpen, tool, ungroupSelection, zoom, zoomAtCenter]);

  useEffect(() => {
    const dismissFloatingPanels = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (editingNode && target) {
        const editingElement = [...(canvasRef.current?.querySelectorAll(".canvas-node") || [])]
          .find((element) => element.dataset.nodeId === editingNode);
        const editor = editingElement?.querySelector(".inline-node-editor");
        const activeElement = window.document.activeElement;
        if (editor && !editor.contains(target) && activeElement instanceof HTMLElement && editor.contains(activeElement)) {
          activeElement.blur();
        }
      }
      if (selectedAnnotationId && !target?.closest(".floating-annotation-panel, .annotation-marker")) setSelectedAnnotationId(null);
      if (pendingAnnotation && !target?.closest(".annotation-composer")) setPendingAnnotation(null);
      if (pagesOpen && !target?.closest(".pages-control")) setPagesOpen(false);
      if (nodeMenu && !target?.closest(".toolbar-popover-wrap")) setNodeMenu(false);
      if (shapeMenuOpen && !target?.closest(".shape-tool-wrap")) setShapeMenuOpen(false);
      if (iconBrowserOpen && !target?.closest('.icon-browser, button[aria-label="Add Heroicon"]')) setIconBrowserOpen(false);
      if (mobileToolsOpen && !target?.closest(".mobile-tool-selector")) setMobileToolsOpen(false);
      if (mobileInsertOpen && !target?.closest(".mobile-tool-selector, .mobile-insert-sheet")) setMobileInsertOpen(false);
      if (nodeToolbarMenu && !target?.closest(".node-style-toolbar, .colour-wheel-popover")) setNodeToolbarMenu(null);
      if (edgeToolbarMenu && !target?.closest(".edge-style-toolbar")) setEdgeToolbarMenu(null);
    };
    window.document.addEventListener("pointerdown", dismissFloatingPanels, true);
    return () => window.document.removeEventListener("pointerdown", dismissFloatingPanels, true);
  }, [edgeToolbarMenu, editingNode, iconBrowserOpen, mobileInsertOpen, mobileToolsOpen, nodeMenu, nodeToolbarMenu, pagesOpen, pendingAnnotation, selectedAnnotationId, shapeMenuOpen]);

  useEffect(() => {
    const onCopy = (event) => {
      if (publicView || ["INPUT", "TEXTAREA", "SELECT"].includes(window.document.activeElement?.tagName) || window.document.activeElement?.isContentEditable) return;
      const payload = selectionPayload();
      if (!payload) return;
      clipboardRef.current = payload;
      event.preventDefault();
      const serialized = JSON.stringify(payload);
      event.clipboardData?.setData("application/x-mymind", serialized);
      event.clipboardData?.setData("text/plain", `MYMIND:${serialized}`);
      showFeedback("copied", (payload.nodes || []).length + (payload.drawings || []).length);
    };
    const onPaste = (event) => {
      if (publicView || editingNode || exportOpen || shareOpen || shortcutsOpen || linkOpen || imageSourceOpen || pendingAnnotation) return;
      const activeTag = window.document.activeElement?.tagName;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(activeTag) || window.document.activeElement?.isContentEditable) return;
      const custom = event.clipboardData?.getData("application/x-mymind");
      const plainText = event.clipboardData?.getData("text/plain") || "";
      const serialized = custom || (plainText.startsWith("MYMIND:") ? plainText.slice(7) : "");
      if (serialized) {
        try { const payload = JSON.parse(serialized); if (pasteElements(payload)) { event.preventDefault(); clipboardRef.current = payload; showFeedback("pasted", (payload.nodes || []).length + (payload.drawings || []).length); return; } }
        catch { /* Continue with image and URL clipboard handling. */ }
      } else if (!event.clipboardData?.items?.length && clipboardRef.current && pasteElements(clipboardRef.current)) { event.preventDefault(); showFeedback("pasted", (clipboardRef.current.nodes || []).length + (clipboardRef.current.drawings || []).length); return; }
      const imageItem = Array.from(event.clipboardData?.items || []).find((item) => item.type.startsWith("image/"));
      if (imageItem) {
        event.preventDefault();
        addImageFile(imageItem.getAsFile());
        showFeedback("pasted", 1);
        return;
      }
      const pastedUrl = normaliseLinkUrl(plainText);
      if (pastedUrl) { event.preventDefault(); addLinkNode(pastedUrl); showFeedback("pasted", 1); return; }
      if (plainText.trim()) { event.preventDefault(); addTextNode(plainText.trim()); showFeedback("pasted", 1); }
    };
    window.addEventListener("copy", onCopy);
    window.addEventListener("paste", onPaste);
    return () => { window.removeEventListener("copy", onCopy); window.removeEventListener("paste", onPaste); };
  }, [addImageFile, addLinkNode, addTextNode, editingNode, exportOpen, imageSourceOpen, linkOpen, pasteElements, pendingAnnotation, publicView, selectionPayload, shareOpen, shortcutsOpen, showFeedback]);

  const shareUrl = `${window.location.origin}${APP_BASE}${document.slug}?page=${encodeURIComponent(document.activePageId)}`;
  const toggleShare = () => updateDocument((doc) => doc.shared ? { ...doc, shared: false, guestEditable: false } : { ...doc, shared: true }, { immediate: true });
  const toggleGuestEditing = () => updateDocument((doc) => ({ ...doc, guestEditable: !doc.guestEditable }), { immediate: true });

  const exportDiagram = async (format, scopeOverride = null) => {
    setExportReady(null);
    setExportBusy(true);
    if (scopeOverride) {
      setExportScope(scopeOverride);
      setExportOpen(true);
    }
    if (format === "mymind") {
      const portable = syncActivePage({ ...document, shared: false, guestEditable: false, folderId: null });
      setExportReady({ blob: new Blob([JSON.stringify({ type: "mymind-canvas", version: 1, exportedAt: new Date().toISOString(), document: portable })], { type: "application/vnd.mymind.canvas+json" }), filename: `${slugify(document.title)}.mymind` });
      setExportBusy(false);
      return;
    }
    const effectiveScope = scopeOverride || exportScope;
    const selectedMode = effectiveScope === "selected";
    const selectedEdges = selectedMode
      ? document.edges.filter((edge) => edgeSelection.includes(edge.id))
      : [];
    const ids = selectedMode ? new Set(selection) : null;
    selectedEdges.forEach((edge) => {
      ids.add(edge.source);
      ids.add(edge.target);
    });
    const availableNodes = document.nodes.filter((node) => !collapsedNodeIds.has(node.id));
    const nodes = selectedMode ? availableNodes.filter((node) => ids.has(node.id)) : availableNodes;
    const drawings = selectedMode ? (document.drawings || []).filter((drawing) => drawingSelection.includes(drawing.id)) : (document.drawings || []);
    const inlineImageData = {};
    await Promise.all(nodes.filter((node) => node.type === "image" && node.imageData && !node.imageData.startsWith("data:")).map(async (node) => {
      try { inlineImageData[node.id] = await toDataUri(node.imageData); }
      catch { inlineImageData[node.id] = null; }
    }));
    const visibleEdges = document.edges.filter((edge) => !edge.hidden && !collapsedNodeIds.has(edge.source) && !collapsedNodeIds.has(edge.target));
    const edges = selectedMode
      ? visibleEdges.filter((edge) => edgeSelection.includes(edge.id) || (ids.has(edge.source) && ids.has(edge.target)))
      : visibleEdges;
    if (!nodes.length && !drawings.length) {
      setExportBusy(false);
      return;
    }
    let minNodeX = Infinity, minNodeY = Infinity, maxNodeX = -Infinity, maxNodeY = -Infinity;
    nodes.forEach((node) => {
      const visual = isLineNode(node) ? lineVisualBounds(node) : nodeBounds(node);
      minNodeX = Math.min(minNodeX, visual.minX);
      minNodeY = Math.min(minNodeY, visual.minY);
      maxNodeX = Math.max(maxNodeX, visual.maxX);
      maxNodeY = Math.max(maxNodeY, visual.maxY);
    });
    drawings.forEach((drawing) => (drawing.points || []).forEach((point) => {
      minNodeX = Math.min(minNodeX, point.x);
      minNodeY = Math.min(minNodeY, point.y);
      maxNodeX = Math.max(maxNodeX, point.x);
      maxNodeY = Math.max(maxNodeY, point.y);
    }));
    const bounds = {
      minX: minNodeX - 70,
      minY: minNodeY - 70,
      maxX: maxNodeX + 70,
      maxY: maxNodeY + 70,
    };
    const width = Math.max(600, bounds.maxX - bounds.minX);
    const height = Math.max(400, bounds.maxY - bounds.minY);
    const escape = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
    const wrapSvgText = (text, maxChars) => {
      const lines = [];
      String(text || "").split("\n").forEach((paragraph) => {
        const words = paragraph.split(/\s+/).filter(Boolean);
        if (!words.length) { lines.push(""); return; }
        let line = "";
        words.forEach((word) => {
          const next = line ? `${line} ${word}` : word;
          if (next.length > maxChars && line) { lines.push(line); line = word; }
          else line = next;
        });
        if (line) lines.push(line);
      });
      return lines.length ? lines : [""];
    };
    const svgLines = (lines, x, startY, lineHeight) => lines.map((line, index) => `<tspan x="${x}" y="${startY + index * lineHeight}">${escape(line)}</tspan>`).join("");
    const paths = edges.map((edge) => {
      const s = nodeMap[edge.source], t = nodeMap[edge.target];
      if (!s || !t) return "";
      const geometry = edgeGeometry(edge, s, t, bounds.minX, bounds.minY);
      const startShape = edgeEndpoint(edge, "start"), endShape = edgeEndpoint(edge, "end");
      const marker = `${startShape !== "none" ? `marker-start="url(#${startShape})"` : ""} ${endShape !== "none" ? `marker-end="url(#${endShape})"` : ""}`;
      const dash = edge.lineStyle === "dashed" ? 'stroke-dasharray="8 7"' : "";
      return `<path d="${geometry.path}" fill="none" stroke="#bcc2cc" stroke-width="2" ${dash} ${marker}/><text x="${geometry.labelX}" y="${geometry.labelY}" text-anchor="middle" font-family="Inter,Arial" font-size="12" font-weight="600" fill="#5267e8">${escape(edge.label || "")}</text>`;
    }).join("");
    const drawingMarkup = (items) => items.map((drawing) => {
      return `<path d="${perfectDrawingPath(drawing, bounds.minX, bounds.minY)}" fill="${drawing.color || "#3f4652"}"/>`;
    }).join("");
    const backDrawingPaths = drawingMarkup(drawings.filter((drawing) => drawing.stackLevel === "back"));
    const frontDrawingPaths = drawingMarkup(drawings.filter((drawing) => drawing.stackLevel !== "back"));
    const cards = nodes.map((node) => {
      const tone = toneForNode(node);
      const shapeColors = accessibleShapeColors(tone.accent);
      const x = node.x - bounds.minX, y = node.y - bounds.minY;
      const size = nodeDimensions(node);
      if (node.type === "image") {
        const href = node.id in inlineImageData ? inlineImageData[node.id] : node.imageData;
        if (!href) return "";
        const fit = node.cropAspect && node.cropAspect !== "original" ? "slice" : "meet";
        return `<image href="${href}" x="${x}" y="${y}" width="${size.width}" height="${size.height}" preserveAspectRatio="xMidYMid ${fit}"/>`;
      }
      if (isLineNode(node)) {
        const stroke = escape(lineStrokeColor(node));
        const strokeWidth = node.strokeWidth || 3;
        const centerY = y + size.height / 2;
        const curve = Number(node.curve) || 0;
        const path = curve ? `M ${x} ${centerY} Q ${x + size.width / 2} ${centerY + curve} ${x + size.width} ${centerY}` : `M ${x} ${centerY} L ${x + size.width} ${centerY}`;
        const markerKey = String(node.id || "line").replace(/[^a-z0-9_-]/gi, "-");
        const arrowId = `export-line-arrow-${markerKey}`;
        const circleId = `export-line-circle-${markerKey}`;
        const markerAttribute = (side) => {
          const shape = lineEndpointShape(node, side);
          if (shape === "arrow") return ` marker-${side}="url(#${arrowId})"`;
          if (shape === "circle") return ` marker-${side}="url(#${circleId})"`;
          return "";
        };
        return `<g transform="rotate(${node.rotation || 0} ${x + size.width / 2} ${y + size.height / 2})"><defs><marker id="${arrowId}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="${stroke}"/></marker><marker id="${circleId}" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><circle cx="4.5" cy="4.5" r="3.2" fill="#fff" stroke="${stroke}" stroke-width="1.5"/></marker></defs><path d="${path}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${node.lineStyle === "dashed" ? ' stroke-dasharray="9 7"' : ""}${markerAttribute("start")}${markerAttribute("end")}/></g>`;
      }
      if (node.type === "basic-shape") {
        const fill = escape(node.fillColor || "#eef1ff");
        const outline = escape(node.outlineColor || "#5367ef");
        const surface = node.shapeKind === "circle"
          ? `<ellipse cx="${x + size.width / 2}" cy="${y + size.height / 2}" rx="${size.width / 2}" ry="${size.height / 2}" fill="${fill}" stroke="${outline}" stroke-width="3"/>`
          : node.shapeKind === "triangle"
            ? `<polygon points="${x + size.width / 2},${y} ${x + size.width},${y + size.height} ${x},${y + size.height}" fill="${fill}" stroke="${outline}" stroke-width="3"/>`
            : `<rect x="${x}" y="${y}" width="${size.width}" height="${size.height}" rx="${node.shapeKind === "square" ? 5 : 9}" fill="${fill}" stroke="${outline}" stroke-width="3"/>`;
        const label = node.label ? `<text x="${x + size.width / 2}" y="${y + size.height / 2 + 5}" text-anchor="middle" font-family="Inter,Arial" font-size="13" font-weight="700" fill="#303746">${escape(node.label)}</text>` : "";
        return `<g transform="rotate(${node.rotation || 0} ${x + size.width / 2} ${y + size.height / 2})">${surface}${label}</g>`;
      }
      if (node.type === "table") {
        const rows = (node.rows || []).slice(0, Math.max(1, Math.floor((size.height - 38) / 30)));
        const columnCount = Math.max(1, ...rows.map((row) => row.length));
        const columnWidth = size.width / columnCount;
        const cells = rows.map((row, rowIndex) => row.map((cell, columnIndex) => {
          const toneName = rowIndex > 0 && node.rowTones?.[rowIndex] ? node.rowTones[rowIndex] : node.columnTones?.[columnIndex];
          const tone = toneName ? palette[toneName] : null;
          const fill = rowIndex === 0 ? (tone ? tone.soft : "#f1f3f7") : (tone ? tone.soft : "#ffffff");
          return `<rect x="${x + columnIndex * columnWidth}" y="${y + 38 + rowIndex * 30}" width="${columnWidth}" height="30" fill="${fill}" stroke="#eceef2"/><text x="${x + columnIndex * columnWidth + 8}" y="${y + 57 + rowIndex * 30}" font-family="Inter,Arial" font-size="10" font-weight="${rowIndex === 0 ? 700 : 400}" fill="#505865">${escape(String(cell).slice(0, 24))}</text>`;
        }).join("")).join("");
        return `<g><rect x="${x}" y="${y}" width="${size.width}" height="${size.height}" rx="12" fill="#fff" stroke="#dfe3e9"/><rect x="${x}" y="${y}" width="${size.width}" height="38" rx="12" fill="#f7f8fb"/><text x="${x + 12}" y="${y + 24}" font-family="Inter,Arial" font-size="11" font-weight="700" fill="#596373">${escape(node.label || "Spreadsheet")}</text>${cells}</g>`;
      }
      if (node.type === "document") {
        const title = escape(node.fileName || node.label || "Document");
        const kind = node.documentKind === "pdf" ? "PDF" : "WORD";
        const preview = String(node.documentText || "").replace(/\s+/g, " ").trim();
        const lines = wrapSvgText(preview || (kind === "PDF" ? "PDF document embedded in this canvas" : "Open the original file to read this document"), Math.max(20, Math.floor(size.width / 8))).slice(0, Math.max(2, Math.floor((size.height - 80) / 18)));
        const copy = lines.map((line, index) => `<text x="${x + 24}" y="${y + 76 + index * 18}" font-family="${kind === "WORD" ? "Georgia,serif" : "Inter,Arial"}" font-size="11" fill="#596373">${escape(line)}</text>`).join("");
        return `<g><rect x="${x}" y="${y}" width="${size.width}" height="${size.height}" rx="12" fill="#fff" stroke="#dfe3e9"/><rect x="${x}" y="${y}" width="${size.width}" height="40" rx="12" fill="#f7f8fb"/><text x="${x + 14}" y="${y + 25}" font-family="Inter,Arial" font-size="11" font-weight="700" fill="#596373">${title}</text><text x="${x + size.width - 14}" y="${y + 25}" text-anchor="end" font-family="Inter,Arial" font-size="8" font-weight="800" fill="#5367ef">${kind}</text>${copy}</g>`;
      }
      if (node.type === "checklist") {
        const items = (node.items || []).slice(0, Math.max(1, Math.floor((size.height - 52) / 28)));
        const rows = items.map((item, index) => {
          const rowY = y + 49 + index * 28;
          const checked = item.completed
            ? `<rect x="${x + 13}" y="${rowY - 11}" width="13" height="13" rx="3" fill="#66707d"/><path d="M${x + 16} ${rowY - 5}l2.3 2.4 4.8-5" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`
            : `<rect x="${x + 13}" y="${rowY - 11}" width="13" height="13" rx="3" fill="#fff" stroke="#cbd1da"/>`;
          const text = escape(String(item.text || "").slice(0, Math.max(12, Math.floor((size.width - 56) / 6.5))));
          const textLimit = x + size.width - 14;
          const strike = item.completed && text ? `<line x1="${x + 35}" y1="${rowY - 4}" x2="${Math.min(textLimit, x + 35 + text.length * 6.2)}" y2="${rowY - 4}" stroke="#69717d" stroke-width="1" opacity=".48"/>` : "";
          return `<g opacity="${item.completed ? ".48" : "1"}">${checked}<text x="${x + 35}" y="${rowY}" font-family="Inter,Arial" font-size="11" fill="#4f5764">${text}</text>${strike}</g>`;
        }).join("");
        const dueDate = formatTaskDueDate(node.dueDate || (node.items || []).find((item) => item.dueDate)?.dueDate);
        const due = dueDate ? `<text x="${x + size.width - 14}" y="${y + 24}" text-anchor="end" font-family="Inter,Arial" font-size="9" font-weight="700" fill="#7d8592">Due ${escape(dueDate)}</text>` : "";
        return `<g><rect x="${x}" y="${y}" width="${size.width}" height="${size.height}" rx="14" fill="#fff" stroke="#dfe3e9"/><path d="M${x} ${y + 38}H${x + size.width}" stroke="#e2e5eb"/><text x="${x + 13}" y="${y + 24}" font-family="Inter,Arial" font-size="11" font-weight="700" fill="#596373">${escape(node.label || "Task list")}</text>${due}${rows}</g>`;
      }
      if (node.type === "icon") {
        const HeroIcon = LucideIcons[node.iconName] || HeroOutlineIcons[node.iconName] || LucideIcons.SparklesIcon;
        const iconMarkup = renderToStaticMarkup(<HeroIcon width={size.width} height={size.height} strokeWidth="1.7" color={tone.accent} />);
        return `<g transform="translate(${x} ${y})">${iconMarkup}</g>`;
      }
      if (node.type === "code") {
        const visibleLines = String(node.label || "").split("\n").slice(0, Math.max(1, Math.floor((size.height - 48) / 17)));
        return `<g><rect x="${x}" y="${y}" width="${size.width}" height="${size.height}" rx="12" fill="#20232a"/><path d="M${x} ${y + 34}H${x + size.width}" stroke="#3a3f4a"/><text x="${x + 13}" y="${y + 22}" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="10" font-weight="700" fill="#aeb8c6">${escape(node.language || "Code")}</text><text xml:space="preserve" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="12" fill="#eef0f6">${svgLines(visibleLines, x + 14, y + 54, 17)}</text></g>`;
      }
      if (node.type === "text") {
        const fontSize = node.fontSize || 24;
        const lines = wrapSvgText(node.label, Math.max(8, Math.floor((size.width - 20) / (fontSize * .58))));
        const background = node.textBackground ? `<rect x="${x}" y="${y}" width="${size.width}" height="${size.height}" rx="10" fill="${node.textBackground}"/>` : "";
        const alignment = node.textAlign || "left";
        const textX = alignment === "center" ? x + size.width / 2 : alignment === "right" ? x + size.width - 10 : x + 10;
        const anchor = alignment === "center" ? "middle" : alignment === "right" ? "end" : "start";
        return `<g>${background}<text text-anchor="${anchor}" font-family="Inter,Arial" font-size="${fontSize}" font-weight="600" fill="${tone.accent}">${svgLines(lines, textX, y + fontSize, fontSize * 1.25)}</text></g>`;
      }
      const titleLines = wrapSvgText(node.label, Math.max(10, Math.floor((size.width - 72) / 7)));
      const subtitleLines = wrapSvgText(node.subtitle || "", Math.max(12, Math.floor((size.width - 72) / 5.6)));
      const titleStart = y + 27;
      const subtitleStart = titleStart + titleLines.length * 17 + 4;
      const shapeSurface = node.shape === "decision"
        ? `<polygon points="${x + size.width / 2},${y} ${x + size.width},${y + size.height / 2} ${x + size.width / 2},${y + size.height} ${x},${y + size.height / 2}" fill="${tone.accent}" stroke="${tone.accent}"/>`
        : node.shape === "data"
          ? `<polygon points="${x + 22},${y} ${x + size.width},${y} ${x + size.width - 22},${y + size.height} ${x},${y + size.height}" fill="${tone.accent}" stroke="${tone.accent}"/>`
          : `<rect x="${x}" y="${y}" width="${size.width}" height="${size.height}" rx="${node.shape === "terminator" ? size.height / 2 : node.shape === "process" ? 9 : 16}" fill="${node.shape ? tone.accent : "#ffffff"}" stroke="${node.shape ? tone.accent : "#e0e4ea"}"/>`;
      if (node.shape) {
        const shapeTitle = wrapSvgText(node.label, Math.max(12, Math.floor((size.width - 50) / 7)));
        const shapeSubtitle = wrapSvgText(node.subtitle || "", Math.max(14, Math.floor((size.width - 50) / 5.6)));
        const contentHeight = shapeTitle.length * 17 + shapeSubtitle.length * 14 + 4;
        const shapeTitleStart = y + (size.height - contentHeight) / 2 + 13;
        const shapeSubtitleStart = shapeTitleStart + shapeTitle.length * 17 + 4;
        return `<g>${shapeSurface}<text text-anchor="middle" font-family="Inter,Arial" font-size="14" font-weight="700" fill="${shapeColors.text}">${svgLines(shapeTitle, x + size.width / 2, shapeTitleStart, 17)}</text><text text-anchor="middle" font-family="Inter,Arial" font-size="11" fill="${shapeColors.muted}">${svgLines(shapeSubtitle, x + size.width / 2, shapeSubtitleStart, 14)}</text></g>`;
      }
      const icon = renderToStaticMarkup(<IconForNode name={node.icon} size={20} aria-hidden="true" />).replace("<svg ", `<svg x="${x + 20}" y="${y + 21}" color="${tone.accent}" `);
      return `<g>${shapeSurface}<circle cx="${x + 30}" cy="${y + 31}" r="17" fill="${tone.soft}"/>${icon}<text font-family="Inter,Arial" font-size="14" font-weight="700" fill="#333944">${svgLines(titleLines, x + 57, titleStart, 17)}</text><text font-family="Inter,Arial" font-size="11" fill="#7a8290">${svgLines(subtitleLines, x + 57, subtitleStart, 14)}</text></g>`;
    }).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#bcc2cc"/></marker><marker id="circle" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><circle cx="4" cy="4" r="3" fill="#ffffff" stroke="#9da5b1" stroke-width="1.5"/></marker></defs><rect width="100%" height="100%" fill="#f7f8fb"/>${paths}${backDrawingPaths}${cards}${frontDrawingPaths}</svg>`;
    const filename = `${slugify(document.title)}-${effectiveScope}`;
    try {
      const blob = format === "svg"
        ? new Blob([svg], { type: "image/svg+xml" })
        : await rasterizeSvg(svg, width, height, format, filename);
      setExportReady({ blob, filename: `${filename}.${format}` });
    } catch (error) {
      console.error("Canvas export failed", error);
      window.alert("MyMind could not finish this export. Please try another format.");
      setExportBusy(false);
      return;
    }
    setExportBusy(false);
  };

  const selectedNode = selection.length === 1 && drawingSelection.length === 0 ? nodeMap[selection[0]] : null;
  const selectionCanScale = drawingSelection.length > 0 || selection.length > 1;
  const isEditingSelectedText = editingNode === selectedNode?.id && selectedNode?.type === "text";
  const selectedNodeSize = selectedNode ? nodeDimensions(selectedNode) : null;
  const selectedLineControls = selectedBounds && isLineNode(selectedNode)
    ? Object.fromEntries(Object.entries(lineControlPoints(selectedNode)).map(([key, point]) => [key, { x: point.x - selectedBounds.x, y: point.y - selectedBounds.y }]))
    : null;
  const selectedNodeScreenTop = selectedNode ? pan.y + selectedNode.y * zoom : 0;
  const nodeToolbarStyle = selectedNode ? {
    left: Math.max(190, Math.min((canvasRef.current?.clientWidth || 900) - 190, pan.x + (selectedNode.x + selectedNodeSize.width / 2) * zoom)),
    top: selectedNodeScreenTop < 78 ? pan.y + (selectedNode.y + selectedNodeSize.height) * zoom + 12 : selectedNodeScreenTop - 12,
    transform: selectedNodeScreenTop < 78 ? "translate(-50%, 0)" : "translate(-50%, -100%)",
  } : null;
  const imageToolbarBelow = selectedNode?.type === "image" && selectedNodeScreenTop < 285;
  const imageToolbarStyle = selectedNode?.type === "image" ? {
    left: Math.max(190, Math.min((canvasRef.current?.clientWidth || 900) - 190, pan.x + (selectedNode.x + selectedNodeSize.width / 2) * zoom)),
    top: imageToolbarBelow ? pan.y + (selectedNode.y + selectedNodeSize.height) * zoom + 16 : selectedNodeScreenTop - 14,
    transform: imageToolbarBelow ? "translate(-50%, 0)" : "translate(-50%, -100%)",
  } : null;
  const selectedEdge = edgeSelection.length === 1 ? document.edges.find((edge) => edge.id === edgeSelection[0]) : null;
  const visibleParticipants = participants.filter((participant) => participant.clientId !== presenceClientRef.current);
  const selectedAnnotation = (document.annotations || []).find((annotation) => annotation.id === selectedAnnotationId) || null;
  const commentItems = (document.pages || []).flatMap((page) => {
    const annotations = page.id === document.activePageId ? (document.annotations || []) : (page.annotations || []);
    return annotations.map((annotation) => ({ annotation, pageId: page.id, pageName: page.name }));
  });
  const focusComment = ({ annotation, pageId }) => {
    if (pageId !== document.activePageId) switchPage(pageId);
    const width = canvasRef.current?.clientWidth || 900;
    const height = canvasRef.current?.clientHeight || 700;
    setPan({ x: width / 2 - (Number(annotation.x) || 0) * zoom, y: height / 2 - (Number(annotation.y) || 0) * zoom });
    setAnnotationsVisible(true);
    setSelectedAnnotationId(annotation.id);
    setSelection([]);
    setEdgeSelection([]);
    setDrawingSelection([]);
  };
  const annotationPanelStyle = selectedAnnotation ? {
    left: Math.max(180, Math.min((canvasRef.current?.clientWidth || 900) - 180, pan.x + selectedAnnotation.x * zoom)),
    top: Math.max(16, Math.min((canvasRef.current?.clientHeight || 700) - 320, pan.y + selectedAnnotation.y * zoom + 14)),
  } : null;
  const pendingAnnotationPanelStyle = pendingAnnotation ? {
    left: Math.max(170, Math.min((canvasRef.current?.clientWidth || 900) - 170, pan.x + pendingAnnotation.x * zoom)),
    top: Math.max(16, Math.min((canvasRef.current?.clientHeight || 700) - 190, pan.y + pendingAnnotation.y * zoom + 14)),
  } : null;
  const selectedEdgeGeometry = selectedEdge && nodeMap[selectedEdge.source] && nodeMap[selectedEdge.target] ? edgeGeometry(selectedEdge, nodeMap[selectedEdge.source], nodeMap[selectedEdge.target]) : null;
  const selectedEdgeScreenPoint = selectedEdgeGeometry ? { x: pan.x + selectedEdgeGeometry.labelX * zoom, y: pan.y + selectedEdgeGeometry.labelY * zoom } : null;
  const edgeToolbarStyle = selectedEdgeScreenPoint ? {
    left: Math.max(225, Math.min((canvasRef.current?.clientWidth || 900) - 225, selectedEdgeScreenPoint.x)),
    top: selectedEdgeScreenPoint.y < 78 ? selectedEdgeScreenPoint.y + 22 : selectedEdgeScreenPoint.y - 15,
    transform: selectedEdgeScreenPoint.y < 78 ? "translate(-50%, 0)" : "translate(-50%, -100%)",
  } : null;

  if (!initialDocument && isPublicLink) return <NotFound />;

  const hasSelection = selection.length > 0 || drawingSelection.length > 0 || edgeSelection.length > 0;
  const commandPaletteCommands = publicView ? [
    { id: "zoom-in", label: "Zoom in", icon: MagnifyingGlassPlus, shortcut: "⌘+", run: () => zoomAtCenter(zoom + .1) },
    { id: "zoom-out", label: "Zoom out", icon: MagnifyingGlassMinus, shortcut: "⌘−", run: () => zoomAtCenter(zoom - .1) },
    { id: "zoom-reset", label: "Reset zoom to 100%", icon: MagnifyingGlass, shortcut: "⌘1", run: () => zoomAtCenter(1) },
    { id: "zoom-content", label: "Zoom to content", icon: Viewfinder, run: zoomToContent },
    { id: "shortcuts", label: "Keyboard shortcuts", icon: HelpCircle, shortcut: "?", run: () => setShortcutsOpen(true) },
  ] : [
    { id: "generate-flow", label: "Generate process flow from text", icon: Sparkle, run: () => setFlowGeneratorOpen(true) },
    { id: "add-idea", label: "Add idea node", icon: Lightbulb, shortcut: "N", run: () => addNode("idea") },
    { id: "add-code", label: "Add code block", icon: Code, run: addCodeNode },
    { id: "add-checklist", label: "Add checklist or task list", icon: LucideIcons.ListChecks, run: addChecklistNode },
    { id: "add-table", label: "Add editable table", icon: LucideIcons.Table2, run: addTableNode },
    { id: "import-file", label: "Import CSV, Excel, PDF, or Word", icon: LucideIcons.FileUp, run: () => tableInputRef.current?.click() },
    { id: "add-text", label: "Add text", icon: TextBlock, shortcut: "T", run: () => addTextNode() },
    { id: "add-image", label: "Add image", icon: Photo, shortcut: "P", run: () => setImageSourceOpen(true) },
    { id: "add-link", label: "Add link", icon: LinkSimple, shortcut: "K", run: () => setLinkOpen(true) },
    { id: "add-shapes", label: "Add shapes", icon: LucideIcons.Shapes, shortcut: "S", run: () => setShapeMenuOpen(true) },
    { id: "add-line", label: "Add line or arrow", icon: ArrowLine, run: addLineShape },
    { id: "add-rectangle", label: "Add rectangle shape", icon: LucideIcons.RectangleHorizontal, run: () => addBasicShape("rectangle") },
    { id: "add-circle", label: "Add circular shape", icon: LucideIcons.Circle, run: () => addBasicShape("circle") },
    { id: "add-triangle", label: "Add triangle shape", icon: LucideIcons.Triangle, run: () => addBasicShape("triangle") },
    { id: "add-square", label: "Add square shape", icon: LucideIcons.Square, run: () => addBasicShape("square") },
    { id: "add-icon", label: "Add icon", icon: Cube, shortcut: "I", run: () => setIconBrowserOpen(true) },
    { id: "tool-select", label: "Select tool", icon: CursorClick, shortcut: "V", run: () => { setTool("select"); setConnectionSource(null); } },
    { id: "tool-hand", label: "Pan tool", icon: Hand, shortcut: "H", run: () => { setTool("hand"); setConnectionSource(null); } },
    { id: "tool-connect", label: "Connect tool", icon: LinkNodes, shortcut: "L", run: () => { setTool("connect"); setConnectionSource(null); } },
    { id: "tool-draw", label: "Draw tool", icon: Pen, shortcut: "D", run: () => { setTool("pen"); setConnectionSource(null); } },
    { id: "tool-comment", label: "Add comment", icon: ChatCircleDots, shortcut: "A", run: () => setTool("annotate") },
    { id: "undo", label: "Undo", icon: Undo2, shortcut: "⌘Z", run: () => applyHistory("undo") },
    { id: "redo", label: "Redo", icon: Redo2, shortcut: "⌘⇧Z", run: () => applyHistory("redo") },
    { id: "zoom-in", label: "Zoom in", icon: MagnifyingGlassPlus, shortcut: "⌘+", run: () => zoomAtCenter(zoom + .1) },
    { id: "zoom-out", label: "Zoom out", icon: MagnifyingGlassMinus, shortcut: "⌘−", run: () => zoomAtCenter(zoom - .1) },
    { id: "zoom-reset", label: "Reset zoom to 100%", icon: MagnifyingGlass, shortcut: "⌘1", run: () => zoomAtCenter(1) },
    { id: "zoom-content", label: "Zoom to content", icon: Viewfinder, run: zoomToContent },
    ...(hasSelection ? [
      { id: "duplicate", label: "Duplicate selection", icon: Copy, shortcut: "⌘D", run: duplicateSelection },
      { id: "group", label: "Group selection", icon: Group, shortcut: "⌘G", run: () => groupSelection() },
      { id: "ungroup", label: "Ungroup selection", icon: Ungroup, shortcut: "⌘⇧G", run: () => ungroupSelection() },
      { id: "front", label: "Bring to front", icon: ArrowUpToLine, shortcut: "⌘]", run: () => changeStacking("front") },
      { id: "back", label: "Send to back", icon: ArrowDownToLine, shortcut: "⌘[", run: () => changeStacking("back") },
      { id: "delete", label: "Delete selection", icon: Trash, shortcut: "⌫", run: deleteSelection },
    ] : []),
    { id: "toggle-comments", label: commentsOpen ? "Hide comments panel" : "Show comments panel", icon: ChatCircleDots, run: () => setCommentsOpen((open) => !open) },
    { id: "export", label: "Export canvas", icon: DownloadSimple, run: () => setExportOpen(true) },
    { id: "share", label: "Share canvas", icon: ShareNetwork, run: () => setShareOpen(true) },
    { id: "shortcuts", label: "Keyboard shortcuts", icon: HelpCircle, shortcut: "?", run: () => setShortcutsOpen(true) },
    ...(!isPublicLink ? [{ id: "back-to-dashboard", label: "Back to all canvases", icon: ArrowLeft, run: () => navigate("/") }] : []),
  ];

  const MobileActiveToolIcon = { select: CursorClick, hand: Hand, connect: LinkNodes, pen: Pen, annotate: ChatCircleDots }[tool] || CursorClick;
  const chooseMobileTool = (nextTool) => {
    setPagesOpen(false);
    setConnectionSource(null);
    setTool(nextTool);
    setMobileToolsOpen(false);
    setMobileInsertOpen(false);
  };
  const mobileToolItems = publicView ? [
    { label: "Pointer", Icon: CursorClick, active: tool === "select", run: () => chooseMobileTool("select") },
    { label: "Hand", Icon: Hand, active: tool === "hand", run: () => chooseMobileTool("hand") },
    { label: "Comment", Icon: ChatCircleDots, active: tool === "annotate", run: () => chooseMobileTool("annotate") },
    { label: "Pages", Icon: FileText, active: pagesOpen, run: () => { setPagesOpen((open) => !open); setMobileToolsOpen(false); } },
    { label: "Help", Icon: HelpCircle, run: () => { setShortcutsOpen(true); setMobileToolsOpen(false); } },
  ] : [
    { label: "Pointer", Icon: CursorClick, active: tool === "select", run: () => chooseMobileTool("select") },
    { label: "Hand", Icon: Hand, active: tool === "hand", run: () => chooseMobileTool("hand") },
    { label: "Connect", Icon: LinkNodes, active: tool === "connect", run: () => chooseMobileTool("connect") },
    { label: "Draw", Icon: Pen, active: tool === "pen", run: () => chooseMobileTool("pen") },
    { label: "Comment", Icon: ChatCircleDots, active: tool === "annotate", run: () => chooseMobileTool("annotate") },
    { label: "Idea", Icon: Plus, run: () => { addNode("idea"); setMobileToolsOpen(false); } },
    { label: "Shapes", Icon: LucideIcons.Shapes, run: () => { setMobileInsertOpen(true); setMobileToolsOpen(false); } },
    { label: "Insert", Icon: Cube, run: () => { setMobileInsertOpen(true); setMobileToolsOpen(false); } },
  ];
  const saveNodeEdit = (node, patch) => {
    const fitted = node.type === "text" && node.textFit !== "free" ? fittedTextDimensions(patch.label, node.fontSize || 24) : {};
    updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((item) => item.id === node.id ? { ...item, ...patch, ...fitted } : item) }));
    setEditingNode(null);
    setSelection([]);
    setEdgeSelection([]);
    setDrawingSelection([]);
  };

  return <div className={`app-shell editor-shell ${isPublicLink ? "is-public" : ""} ${embedMode ? "is-embed" : ""}`}>
    <div className="sr-only" aria-live="polite" aria-atomic="true">{connectionSource ? `Connection starts at ${document.nodes.find((node) => node.id === connectionSource.nodeId)?.label || "node"}, ${connectionSource.port} port. Tab to a destination port and activate it, or press Escape to cancel.` : ""}</div>
    {commandPaletteOpen && <CommandPalette commands={commandPaletteCommands} onClose={() => setCommandPaletteOpen(false)} />}
    {flowGeneratorOpen && <FlowGeneratorDialog onClose={() => setFlowGeneratorOpen(false)} onGenerate={generateFlow} />}
    {!embedMode && <header className="topbar editor-topbar">
      <div className="editor-title-row">
        {!isPublicLink && <button className="editor-back-button" aria-label="Back to dashboard" onClick={() => navigate("/")}><ArrowLeft size={16} /></button>}
        <input
          className="document-title"
          value={document.title}
          readOnly={isPublicLink}
          aria-readonly={isPublicLink}
          onChange={(event) => {
            const title = event.target.value;
            updateDocument((doc) => ({ ...doc, title, slug: documentSlug(title, doc.id) }));
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            event.currentTarget.blur();
          }}
          onBlur={() => updateDocument((doc) => ({ ...doc, slug: documentSlug(doc.title, doc.id) }), { immediate: true })}
        />
      </div>
      <div className="topbar-actions">
        {(!isPublicLink || visibleParticipants.length > 0) && <span className="topbar-presence" title={[...(!isPublicLink ? ["Christine"] : []), ...visibleParticipants.map((participant) => participant.name)].join(", ")} aria-label={`${visibleParticipants.length + 1} ${visibleParticipants.length ? "people" : "person"} currently here`}>
          {!isPublicLink && <span className="avatar topbar-avatar" style={{ background: participantAvatarColor("Christine") }}>CU</span>}
          {collaborationEnabled && visibleParticipants.slice(0, isPublicLink ? 3 : 2).map((participant, index) => <span key={participant.clientId} className={`avatar topbar-avatar is-${participant.role}`} style={{ background: participantAvatarColor(participant.clientId || participant.name, index + 1) }} aria-hidden="true"><UserCircle size={14} /></span>)}
        </span>}
        <span className="save-state"><span /> {publicView ? "View only" : isPublicLink ? `Guest · ${saveState}` : saveState}</span>
        <button className={`icon-button comments-toggle ${commentsOpen ? "active" : ""}`} aria-pressed={commentsOpen} aria-label={commentsOpen ? "Hide comments panel" : "Show comments panel"} title={commentsOpen ? "Hide comments panel" : "Show comments panel"} onClick={() => { setCommentsOpen((open) => !open); setExportOpen(false); setAnnotationsVisible(true); }}><ChatCircleDots size={19} />{commentItems.length > 0 && <span>{commentItems.length}</span>}</button>
        {!publicView && <button className={`secondary-button ${exportOpen ? "active" : ""}`} aria-expanded={exportOpen} onClick={() => { setExportOpen((open) => !open); setCommentsOpen(false); }}><DownloadSimple size={17} /> Export <CaretDown size={13} /></button>}
        {!isPublicLink && <button className="primary-button" onClick={() => setShareOpen(true)}><ShareNetwork size={17} /> Share</button>}
        {isPublicLink && <span className="public-pill"><ShareNetwork size={15} /> {publicView ? "Shared canvas" : "Guest editing"}</span>}
      </div>
    </header>}

    <div className="editor-body">
      {!publicView && <aside className="left-toolbar" aria-label="Canvas tools">
        <PagesPanel pages={document.pages} activePageId={document.activePageId} open={pagesOpen} canManage onToggle={() => { setNodeMenu(false); setShapeMenuOpen(false); setPagesOpen((value) => !value); }} onSwitch={switchPage} onAdd={addPage} onRename={renamePage} onDelete={deletePage} />
        <span />
        <button className={!pagesOpen && !nodeMenu && tool === "select" ? "active" : ""} title="Pointer · V" aria-label="Pointer tool" aria-keyshortcuts="V" onClick={() => { setPagesOpen(false); setNodeMenu(false); setTool("select"); }}><CursorClick size={21} /></button>
        <button className={!pagesOpen && !nodeMenu && tool === "hand" ? "active" : ""} title="Hand tool · H" aria-label="Hand tool" aria-keyshortcuts="H" onClick={() => { setPagesOpen(false); setNodeMenu(false); setTool("hand"); }}><Hand size={21} /></button>
        <span />
        <button className={!pagesOpen && !nodeMenu && tool === "connect" ? "active" : ""} title="Link nodes · L" aria-label="Link nodes" aria-keyshortcuts="L" onClick={() => { setPagesOpen(false); setNodeMenu(false); setTool("connect"); setConnectionSource(null); }}><LinkNodes size={21} /></button>
        <button className={!pagesOpen && !nodeMenu && tool === "pen" ? "active" : ""} title="Draw · D" aria-label="Draw with pen" aria-keyshortcuts="D" onClick={() => { setPagesOpen(false); setNodeMenu(false); setTool("pen"); setConnectionSource(null); }}><Pen size={21} /></button>
        <button className={!pagesOpen && !nodeMenu && tool === "annotate" ? "active" : ""} title="Annotate · A" aria-label="Add annotation" aria-keyshortcuts="A" onClick={() => { setPagesOpen(false); setNodeMenu(false); setTool("annotate"); setConnectionSource(null); }}><ChatCircleDots size={21} /></button>
        <div className="toolbar-popover-wrap">
          <button className={nodeMenu ? "active" : ""} title="Add node · N" aria-label="Add node" aria-keyshortcuts="N" onClick={() => { setPagesOpen(false); setShapeMenuOpen(false); setNodeMenu(!nodeMenu); }}><Plus size={22} /></button>
          {nodeMenu && <div className="node-menu">
            <p>Add node</p>
            <button onClick={() => { setNodeMenu(false); setFlowGeneratorOpen(true); }}><span className="menu-node violet"><Sparkle size={18} /></span><span><strong>Generate flow</strong><small>Turn a journey into a diagram</small></span></button>
            <button onClick={() => addNode("idea")}><span className="menu-node violet"><Brain size={18} /></span><span><strong>Idea</strong><small>Thought or topic</small></span></button>
            <button onClick={() => addNode("person")}><span className="menu-node blue"><UserCircle size={18} /></span><span><strong>Person</strong><small>Role or audience</small></span></button>
            <button onClick={() => addNode("process")}><span className="menu-node aqua"><CirclesFour size={18} /></span><span><strong>Process</strong><small>Step or system</small></span></button>
            <button onClick={() => addNode("outcome")}><span className="menu-node amber"><Check size={18} /></span><span><strong>Outcome</strong><small>Result or decision</small></span></button>
            <button onClick={addCodeNode}><span className="menu-node slate"><Code size={18} /></span><span><strong>Code block</strong><small>Write or paste code</small></span></button>
            <button onClick={addChecklistNode}><span className="menu-node slate"><LucideIcons.ListChecks size={18} /></span><span><strong>Task list</strong><small>Checklist with completion states</small></span></button>
            <button onClick={addTableNode}><span className="menu-node aqua"><LucideIcons.Table2 size={18} /></span><span><strong>Table</strong><small>Editable rows and columns</small></span></button>
            <div className="node-menu-divider"><span>Flowchart</span></div>
            <button onClick={() => addNode("terminator")}><span className="menu-node violet"><Flag size={18} /></span><span><strong>Start / End</strong><small>Beginning or end</small></span></button>
            <button onClick={() => addNode("decision")}><span className="menu-node amber"><Check size={18} /></span><span><strong>Decision</strong><small>Branch the flow</small></span></button>
            <button onClick={() => addNode("data")}><span className="menu-node blue"><Database size={18} /></span><span><strong>Input / Output</strong><small>Data in or out</small></span></button>
          </div>}
        </div>
        <button title="Add text · T" aria-label="Add text" aria-keyshortcuts="T" onClick={() => addTextNode()}><HeadingOne size={21} /></button>
        <button className={iconBrowserOpen ? "active" : ""} title="Add icon · I" aria-label="Add Heroicon" aria-keyshortcuts="I" onClick={() => { setPagesOpen(false); setNodeMenu(false); setIconBrowserOpen((open) => !open); }}><Cube size={21} /></button>
        <div className="toolbar-popover-wrap shape-tool-wrap">
          <button className={shapeMenuOpen ? "active" : ""} title="Add shapes · S" aria-label="Add shapes" aria-keyshortcuts="S" aria-expanded={shapeMenuOpen} onClick={() => { setPagesOpen(false); setNodeMenu(false); setShapeMenuOpen((open) => !open); }}><LucideIcons.Shapes size={21} /></button>
          {shapeMenuOpen && <div className="node-menu basic-shape-menu"><p>Add shapes</p>
            <button onClick={addLineShape}><span className="menu-node slate"><ArrowLine size={18} /></span><span><strong>Line</strong><small>Add arrow ends or bend into a curve</small></span></button>
            <button onClick={() => addBasicShape("rectangle")}><span className="menu-node blue"><LucideIcons.RectangleHorizontal size={18} /></span><span><strong>Rectangle</strong><small>Free width and height</small></span></button>
            <button onClick={() => addBasicShape("circle")}><span className="menu-node aqua"><LucideIcons.Circle size={18} /></span><span><strong>Circular</strong><small>Proportional resize</small></span></button>
            <button onClick={() => addBasicShape("triangle")}><span className="menu-node amber"><LucideIcons.Triangle size={18} /></span><span><strong>Triangle</strong><small>Free width and height</small></span></button>
            <button onClick={() => addBasicShape("square")}><span className="menu-node violet"><LucideIcons.Square size={18} /></span><span><strong>Square</strong><small>Proportional resize</small></span></button>
          </div>}
        </div>
        <button title="Add picture · P" aria-label="Add picture from URL or file" aria-keyshortcuts="P" onClick={() => setImageSourceOpen(true)}><Photo size={21} /></button>
        <button title="Add editable table" aria-label="Add editable table" onClick={addTableNode}><LucideIcons.Table2 size={21} /></button>
        <button title="Import CSV, Excel, PDF or Word" aria-label="Import CSV, Excel, PDF or Word into canvas" onClick={() => tableInputRef.current?.click()}><LucideIcons.FileUp size={21} /></button>
        <button title="Add link · K" aria-label="Add link" aria-keyshortcuts="K" onClick={() => setLinkOpen(true)}><LinkSimple size={21} /></button>
        <input ref={imageInputRef} className="visually-hidden-input" type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) { addImageFile(file); setImageSourceOpen(false); } event.target.value = ""; }} />
        <input ref={tableInputRef} className="visually-hidden-input" type="file" accept=".csv,.xlsx,.pdf,.doc,.docx,text/csv,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) void addImportedFile(file); }} />
        <span />
        <button title="Delete selected" disabled={!selection.length && !edgeSelection.length && !drawingSelection.length} onClick={deleteSelection}><Trash size={20} /></button>
        <button title="Keyboard shortcuts · ?" aria-label="Keyboard shortcuts" aria-keyshortcuts="?" onClick={() => setShortcutsOpen(true)}><HelpCircle size={21} /></button>
      </aside>}
      {!publicView && iconBrowserOpen && <IconBrowser onSelect={addIconNode} onClose={() => setIconBrowserOpen(false)} />}
      {publicView && !embedMode && <aside className="left-toolbar public-annotation-toolbar" aria-label="Shared canvas tools">
        <PagesPanel pages={document.pages} activePageId={document.activePageId} open={pagesOpen} canManage={false} onToggle={() => setPagesOpen((value) => !value)} onSwitch={switchPage} />
        <span />
        <button className={!pagesOpen && tool === "select" ? "active" : ""} title="Pointer · V" aria-label="Pointer tool" aria-keyshortcuts="V" onClick={() => { setPagesOpen(false); setTool("select"); }}><CursorClick size={21} /></button>
        <button className={!pagesOpen && tool === "hand" ? "active" : ""} title="Hand tool · H" aria-label="Hand tool" aria-keyshortcuts="H" onClick={() => { setPagesOpen(false); setTool("hand"); }}><Hand size={21} /></button>
        <span />
        <button className={!pagesOpen && tool === "annotate" ? "active" : ""} title="Annotate · A" aria-label="Add annotation" aria-keyshortcuts="A" onClick={() => { setPagesOpen(false); setTool(tool === "annotate" ? "select" : "annotate"); }}><ChatCircleDots size={21} /></button>
        <button title="Keyboard shortcuts · ?" aria-label="Keyboard shortcuts" onClick={() => setShortcutsOpen(true)}><HelpCircle size={20} /></button>
      </aside>}

      {!embedMode && <div className={`mobile-tool-selector ${mobileToolsOpen ? "open" : ""}`}>
        {mobileToolsOpen && <button className="mobile-tool-scrim" aria-label="Close tool selector" onClick={() => setMobileToolsOpen(false)} />}
        <div className="mobile-tool-wheel" role="toolbar" aria-label="Canvas tools">
          {mobileToolsOpen && mobileToolItems.map(({ label, Icon, active, run }, index) => {
            const angle = -90 + index * (360 / mobileToolItems.length);
            const radius = 86;
            const left = 118 + Math.cos(angle * Math.PI / 180) * radius;
            const top = 118 + Math.sin(angle * Math.PI / 180) * radius;
            return <button key={label} className={`mobile-radial-tool ${active ? "active" : ""}`} style={{ left, top, animationDelay: `${index * 12}ms` }} aria-label={label} onClick={run}><Icon size={20} /><span>{label}</span></button>;
          })}
          <button className="mobile-tool-hub" aria-expanded={mobileToolsOpen} aria-label={mobileToolsOpen ? "Close canvas tools" : `Open canvas tools. Current tool: ${tool}`} onClick={() => { setMobileInsertOpen(false); setMobileToolsOpen((open) => !open); }}><MobileActiveToolIcon size={25} /><span>{tool === "pen" ? "Draw" : tool === "annotate" ? "Comment" : tool === "connect" ? "Connect" : tool === "hand" ? "Hand" : "Pointer"}</span></button>
        </div>
        <PagesPanel pages={document.pages} activePageId={document.activePageId} open={pagesOpen} canManage={!publicView} onToggle={() => setPagesOpen((open) => !open)} onSwitch={switchPage} onAdd={addPage} onRename={renamePage} onDelete={deletePage} />
      </div>}

      {!publicView && mobileInsertOpen && <aside className="mobile-insert-sheet" aria-label="Insert canvas element">
        <div><strong>Insert</strong><button aria-label="Close insert tools" onClick={() => setMobileInsertOpen(false)}><X size={18} /></button></div>
        <section>
          <button onClick={() => { setFlowGeneratorOpen(true); setMobileInsertOpen(false); }}><Sparkle size={20} /><span>Generate flow</span></button>
          <button onClick={() => { setPagesOpen(true); setMobileInsertOpen(false); }}><FileText size={20} /><span>Pages</span></button>
          <button onClick={() => { addTextNode(); setMobileInsertOpen(false); }}><HeadingOne size={20} /><span>Text</span></button>
          <button onClick={() => { addCodeNode(); setMobileInsertOpen(false); }}><Code size={20} /><span>Code</span></button>
          <button onClick={() => { addChecklistNode(); setMobileInsertOpen(false); }}><LucideIcons.ListChecks size={20} /><span>List</span></button>
          <button onClick={() => { addTableNode(); setMobileInsertOpen(false); }}><LucideIcons.Table2 size={20} /><span>Table</span></button>
          <button onClick={() => { setIconBrowserOpen(true); setMobileInsertOpen(false); }}><Cube size={20} /><span>Icon</span></button>
          <button onClick={() => { setImageSourceOpen(true); setMobileInsertOpen(false); }}><Photo size={20} /><span>Picture</span></button>
          <button onClick={() => { setLinkOpen(true); setMobileInsertOpen(false); }}><LinkSimple size={20} /><span>Link</span></button>
          <button onClick={() => { tableInputRef.current?.click(); setMobileInsertOpen(false); }}><LucideIcons.FileUp size={20} /><span>Import file</span></button>
          <button onClick={() => { addLineShape(); setMobileInsertOpen(false); }}><ArrowLine size={20} /><span>Line</span></button>
          <button onClick={() => { addBasicShape("rectangle"); setMobileInsertOpen(false); }}><LucideIcons.RectangleHorizontal size={20} /><span>Rectangle</span></button>
          <button onClick={() => { addBasicShape("circle"); setMobileInsertOpen(false); }}><LucideIcons.Circle size={20} /><span>Circle</span></button>
          <button onClick={() => { setShortcutsOpen(true); setMobileInsertOpen(false); }}><HelpCircle size={20} /><span>Help</span></button>
        </section>
      </aside>}

      <main ref={canvasRef} className={`canvas ${tool === "hand" || spaceHeld ? "is-panning" : ""} ${tool === "pen" ? "is-drawing" : ""} ${tool === "annotate" ? "is-annotating" : ""}`} onPointerDownCapture={onCanvasPointerDownCapture} onPointerDown={onCanvasPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onWheel={onWheel} onDragOver={(event) => { if (Array.from(event.dataTransfer?.items || []).some((item) => item.type.startsWith("image/"))) event.preventDefault(); }} onDrop={(event) => { const file = Array.from(event.dataTransfer?.files || []).find((item) => item.type.startsWith("image/")); if (file) { event.preventDefault(); addImageFile(file, { x: event.clientX, y: event.clientY }); } }}>
        <div className="canvas-grid" style={{ backgroundPosition: `${pan.x}px ${pan.y}px`, backgroundSize: `${24 * zoom}px ${24 * zoom}px` }} />
        <div className="world" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}>
          <svg className="edge-layer" width="4000" height="2400" viewBox="-1000 -600 4000 2400">
            <defs><marker id="canvas-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" /></marker><marker id="preview-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#5367ef" /></marker><marker id="canvas-circle" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><circle cx="4.5" cy="4.5" r="3.2" /></marker></defs>
            {connectionSource && connectionPreview && nodeMap[connectionSource.nodeId] && <path className="connection-preview" d={connectionPreviewPath(nodeMap[connectionSource.nodeId], connectionSource.port, connectionPreview)} markerEnd="url(#preview-arrow)" />}
            {reconnectPreview && (() => { const edge = document.edges.find((item) => item.id === reconnectPreview.edgeId); const source = edge && nodeMap[edge.source]; const target = edge && nodeMap[edge.target]; return edge && source && target ? <path className="connection-preview reconnect-preview" d={reconnectPreviewPath(edge, source, target, reconnectPreview.side, reconnectPreview.point)} markerEnd="url(#preview-arrow)" /> : null; })()}
            {document.edges.filter((edge) => (!edge.hidden && !collapsedNodeIds.has(edge.source) && !collapsedNodeIds.has(edge.target)) || vanishingEdgeIds.has(edge.id)).map((edge) => <CanvasEdge key={edge.id} edge={edge} source={nodeMap[edge.source]} target={nodeMap[edge.target]} selected={edgeSelection.includes(edge.id)} reconnecting={reconnectPreview?.edgeId === edge.id} panning={spaceHeld || tool === "hand" || tool === "pen"} hiding={edge.hidden} onSelect={() => { if (publicView) return; setEditingEdge(null); setEdgeToolbarMenu(null); setEdgeSelection([edge.id]); setDrawingSelection([]); setSelection([]); setConnectionSource(null); setTool("select"); }} onEdit={() => { if (publicView) return; setEdgeSelection([edge.id]); setEdgeToolbarMenu(null); setEditingEdge(edge.id); }} onReconnect={(side, event) => startReconnect(edge, side, event)} onBend={(axis, event) => startEdgeBend(edge, axis, event)} />)}
          </svg>
          <svg className="drawing-layer drawing-layer-back" width="4000" height="2400" viewBox="-1000 -600 4000 2400">
            {(document.drawings || []).filter((drawing) => drawing.stackLevel === "back").map((drawing) => <DrawingStroke key={drawing.id} drawing={drawing} selected={drawingSelection.includes(drawing.id)} passive={spaceHeld || tool !== "select"} onSelect={(event) => onDrawingPointerDown(event, drawing)} onContextMenu={(event) => openDrawingContextMenu(event, drawing)} />)}
          </svg>
          {document.nodes.filter((node) => !collapsedNodeIds.has(node.id) || vanishingNodeIds.has(node.id)).map((node) => <CanvasNode key={node.id} node={node} hiding={collapsedNodeIds.has(node.id)} hiddenConnectionCount={document.edges.filter((edge) => (edge.source === node.id || edge.target === node.id) && edge.hidden).length} onShowHidden={() => showHiddenConnections(node.id)} selected={selection.includes(node.id)} connecting={connectionSource?.nodeId === node.id} dropTarget={connectionTargetId === node.id} editing={editingNode === node.id} onEdit={() => { if (!publicView && !["image", "arrow", "icon", "table", "document", "checklist"].includes(node.type) && !(node.type === "basic-shape" && node.shapeKind === "line")) { setNodeToolbarMenu(null); setEditingNode(node.id); } }} onSaveEdit={(patch) => saveNodeEdit(node, patch)} onCancelEdit={() => setEditingNode(null)} onTableChange={publicView ? null : (patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((item) => item.id === node.id ? { ...item, ...patch } : item) }))} onChecklistChange={publicView ? null : (items) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((item) => item.id === node.id ? { ...item, items } : item) }))} onChecklistDueDateChange={publicView ? null : (dueDate) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((item) => item.id === node.id ? { ...item, dueDate } : item) }))} onPointerDown={onNodePointerDown} onPortActivate={(port) => activateConnectionPort(node, port)} onContextMenu={(event) => openNodeContextMenu(event, node)} onKeyDown={(event) => { if (event.target instanceof Element && event.target.closest("input,textarea,select,[contenteditable='true']")) return; if (!publicView && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); setSelection([node.id]); setEdgeSelection([]); setDrawingSelection([]); } }} />)}
          <svg className="drawing-layer" width="4000" height="2400" viewBox="-1000 -600 4000 2400">
            {(document.drawings || []).filter((drawing) => drawing.stackLevel !== "back").map((drawing) => <DrawingStroke key={drawing.id} drawing={drawing} selected={drawingSelection.includes(drawing.id)} passive={spaceHeld || tool !== "select"} onSelect={(event) => onDrawingPointerDown(event, drawing)} onContextMenu={(event) => openDrawingContextMenu(event, drawing)} />)}
            {draftDrawing && <DrawingStroke drawing={draftDrawing} passive />}
          </svg>
          {!publicView && marquee && <SelectionMarquee bounds={marquee} zoom={zoom} />}
          {!publicView && selectedBounds && !isEditingSelectedText && <SelectionFrame bounds={selectedBounds} zoom={zoom} count={selection.length + drawingSelection.length} resizable={(selectionCanScale || ["image", "text", "code", "checklist", "table", "document", "icon", "arrow", "link", "basic-shape"].includes(selectedNode?.type)) && !isLineNode(selectedNode) && rotationModeId !== selectedNode?.id} rotatable={["arrow", "basic-shape"].includes(selectedNode?.type) && !isLineNode(selectedNode) && rotationModeId === selectedNode.id} lineEndpoints={!selectionCanScale && isLineNode(selectedNode)} lineControls={selectedLineControls} horizontalHandles={!selectionCanScale && selectedNode?.type === "basic-shape" && selectedNode.shapeKind === "rectangle" && rotationModeId !== selectedNode.id} rotation={isLineNode(selectedNode) ? 0 : selectedNode?.rotation || 0} resizeLabel={selectionCanScale ? "selection" : selectedNode?.type || "element"} rotateLabel={selectedNode?.type === "basic-shape" ? "shape" : "arrow"} onResizeStart={selectionCanScale ? startSelectionResize : startElementResize} onRotateStart={startElementRotate} onLineEndpointStart={startLineEndpointDrag} onLineCurveStart={startLineCurveDrag} />}
          {!embedMode && annotationsVisible && (document.annotations || []).map((annotation) => <AnnotationMarker key={annotation.id} annotation={annotation} selected={annotation.id === selectedAnnotationId} draggable={canManageAnnotation(annotation.id)} onDragStart={(event) => startAnnotationDrag(annotation, event)} onSelect={() => { setSelectedAnnotationId(annotation.id); setSelection([]); setEdgeSelection([]); setDrawingSelection([]); }} />)}
        </div>
        {!publicView && alignToolbarMounted && <div className={`alignment-toolbar ${alignToolbarExiting ? "is-exiting" : ""}`} role="toolbar" aria-label="Align selected elements" onPointerDown={(event) => event.stopPropagation()}>
          <div className="alignment-group" role="group" aria-label="Horizontal alignment">
            <button type="button" className="alignment-button" title="Align left" aria-label="Align left" onClick={() => alignSelected("left")}><LucideIcons.AlignHorizontalJustifyStart size={18} /><span>Left</span></button>
            <button type="button" className="alignment-button" title="Align horizontal centers" aria-label="Align horizontal centers" onClick={() => alignSelected("center")}><LucideIcons.AlignHorizontalJustifyCenter size={18} /><span>Center</span></button>
            <button type="button" className="alignment-button" title="Align right" aria-label="Align right" onClick={() => alignSelected("right")}><LucideIcons.AlignHorizontalJustifyEnd size={18} /><span>Right</span></button>
          </div>
          <span className="alignment-divider" />
          <div className="alignment-group" role="group" aria-label="Vertical alignment">
            <button type="button" className="alignment-button" title="Align top" aria-label="Align top" onClick={() => alignSelected("top")}><LucideIcons.AlignVerticalJustifyStart size={18} /><span>Top</span></button>
            <button type="button" className="alignment-button" title="Align vertical centers" aria-label="Align vertical centers" onClick={() => alignSelected("middle")}><LucideIcons.AlignVerticalJustifyCenter size={18} /><span>Middle</span></button>
            <button type="button" className="alignment-button" title="Align bottom" aria-label="Align bottom" onClick={() => alignSelected("bottom")}><LucideIcons.AlignVerticalJustifyEnd size={18} /><span>Bottom</span></button>
          </div>
        </div>}
        {tool === "connect" && <div className="mode-toast"><LinkNodes size={16} /> {connectionSource ? "Choose a destination node" : "Choose a starting node"}</div>}
        {tool === "annotate" && !pendingAnnotation && <div className="mode-toast"><ChatCircleDots size={16} /> Click anywhere to add an annotation</div>}
        {rotationFeedback !== null && <div className="mode-toast rotation-mode-toast"><ArrowsClockwise size={16} /> Rotating {selectedNode?.type === "basic-shape" ? "shape" : "arrow"} <strong>{rotationFeedback}°</strong></div>}
        {!publicView && drawingToolbarMounted && <DrawingThicknessToolbar exiting={drawingToolbarExiting} width={penWidth} color={penColor} streamline={penStreamline} mode={penMode} selectionCount={drawingSelection.length} onChange={changeDrawingWidth} onColorChange={changeDrawingColor} onStreamlineChange={changeDrawingStreamline} onModeChange={changeDrawingMode} onDelete={deleteSelection} />}
        {!publicView && selectedNode && !selectedNode.type && !editingNode && <NodeStyleToolbar node={selectedNode} style={nodeToolbarStyle} openMenu={nodeToolbarMenu} setOpenMenu={setNodeToolbarMenu} connectionCount={document.edges.filter((edge) => edge.source === selectedNode.id || edge.target === selectedNode.id).length} hiddenConnectionCount={document.edges.filter((edge) => (edge.source === selectedNode.id || edge.target === selectedNode.id) && edge.hidden).length} onHideConnections={() => { hideNodeConnections(selectedNode.id); setNodeToolbarMenu(null); }} onShowConnections={() => { showHiddenConnections(selectedNode.id); setNodeToolbarMenu(null); }} onChange={(patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === selectedNode.id ? { ...node, ...patch } : node) }))} onDelete={deleteSelection} />}
        {!publicView && selectedNode?.type === "text" && !editingNode && <TextStyleToolbar node={selectedNode} style={nodeToolbarStyle} openMenu={nodeToolbarMenu} setOpenMenu={setNodeToolbarMenu} onChange={(patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === selectedNode.id ? { ...node, ...patch } : node) }))} onDelete={deleteSelection} />}
        {!publicView && selectedNode?.type === "code" && !editingNode && <CodeStyleToolbar style={nodeToolbarStyle} onEdit={() => setEditingNode(selectedNode.id)} onDelete={deleteSelection} />}
        {!publicView && selectedNode?.type === "image" && <ImageStyleToolbar node={selectedNode} style={imageToolbarStyle} popoverPlacement={imageToolbarBelow ? "below" : "above"} openMenu={nodeToolbarMenu} setOpenMenu={setNodeToolbarMenu} onChange={(patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === selectedNode.id ? { ...node, ...patch } : node) }))} onDelete={deleteSelection} />}
        {!publicView && selectedNode?.type === "icon" && <IconStyleToolbar node={selectedNode} style={nodeToolbarStyle} openMenu={nodeToolbarMenu} setOpenMenu={setNodeToolbarMenu} onChange={(patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === selectedNode.id ? { ...node, ...patch } : node) }))} onDelete={deleteSelection} />}
        {!publicView && isLineNode(selectedNode) && <LineStyleToolbar node={selectedNode} style={nodeToolbarStyle} openMenu={nodeToolbarMenu} setOpenMenu={setNodeToolbarMenu} onChange={(patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === selectedNode.id ? { ...node, ...patch } : node) }))} onDelete={deleteSelection} />}
        {!publicView && selectedNode?.type === "basic-shape" && selectedNode.shapeKind !== "line" && !editingNode && <BasicShapeToolbar node={selectedNode} style={nodeToolbarStyle} openMenu={nodeToolbarMenu} setOpenMenu={setNodeToolbarMenu} onEdit={() => setEditingNode(selectedNode.id)} onChange={(patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === selectedNode.id ? { ...node, ...patch } : node) }))} onDelete={deleteSelection} />}
        {!publicView && selectedNode?.type === "link" && !editingNode && <LinkStyleToolbar node={selectedNode} style={nodeToolbarStyle} onChange={(patch) => updateDocument((doc) => ({ ...doc, nodes: doc.nodes.map((node) => node.id === selectedNode.id ? { ...node, ...patch } : node) }))} onDelete={deleteSelection} />}
        {!publicView && selectedEdge && selectedEdgeGeometry && !editingEdge && <EdgeStyleToolbar edge={selectedEdge} style={edgeToolbarStyle} openMenu={edgeToolbarMenu} setOpenMenu={setEdgeToolbarMenu} onEditLabel={() => { setEdgeToolbarMenu(null); setEditingEdge(selectedEdge.id); }} onChange={(patch) => updateDocument((doc) => ({ ...doc, edges: doc.edges.map((edge) => edge.id === selectedEdge.id ? { ...edge, ...patch } : edge) }))} onHide={hideSelectedConnection} onDelete={deleteSelection} />}
        {!publicView && selectedEdge && selectedEdgeScreenPoint && editingEdge === selectedEdge.id && <EdgeLabelEditor edge={selectedEdge} style={{ left: selectedEdgeScreenPoint.x, top: selectedEdgeScreenPoint.y }} onSave={(label) => { updateDocument((doc) => ({ ...doc, edges: doc.edges.map((edge) => edge.id === selectedEdge.id ? { ...edge, label } : edge) })); setEditingEdge(null); }} onCancel={() => setEditingEdge(null)} />}
        {annotationsVisible && selectedAnnotation && <AnnotationInspector floating style={annotationPanelStyle} annotation={selectedAnnotation} publicView={isPublicLink} canEdit={canManageAnnotation(selectedAnnotation.id)} canEditReply={(replyId) => canManageAnnotation(replyId)} onUpdate={(comment) => updateAnnotationComment(selectedAnnotation.id, comment)} onDelete={() => deleteAnnotation(selectedAnnotation.id)} onReply={(reply) => addAnnotationReply(selectedAnnotation.id, reply)} onUpdateReply={(replyId, comment) => mutateAnnotationReply(selectedAnnotation.id, replyId, "reply-update", comment)} onDeleteReply={(replyId) => mutateAnnotationReply(selectedAnnotation.id, replyId, "reply-delete")} onClose={() => setSelectedAnnotationId(null)} />}
        {pendingAnnotation && <AnnotationDialog publicView={isPublicLink} style={pendingAnnotationPanelStyle} onClose={() => setPendingAnnotation(null)} onAdd={addAnnotation} />}
        {contextMenu && <CanvasContextMenu
          menu={contextMenu}
          canGroup={(contextMenu.nodeIds.length + contextMenu.drawingIds.length) > 1}
          canUngroup={[...document.nodes, ...(document.drawings || [])].some((item) => item.groupId && [...contextMenu.nodeIds, ...contextMenu.drawingIds].includes(item.id))}
          canRotate={Boolean(contextMenu.rotateNodeId)}
          canArrangeByColour={contextMenu.drawingIds.length === 0 && contextMenu.nodeIds.length > 1 && contextMenu.nodeIds.every((id) => document.nodes.some((node) => node.id === id && (node.type === "image" || node.type === "link")))}
          onGroup={() => groupSelection(contextMenu)}
          onUngroup={() => ungroupSelection(contextMenu)}
          onRotate={() => { setRotationModeId(contextMenu.rotateNodeId); setContextMenu(null); }}
          onArrangeByColour={() => arrangeSelectionByVisualColour(contextMenu)}
          onDelete={() => { deleteSelection(); setContextMenu(null); }}
          onExport={(format) => { exportDiagram(format, "selected").catch((error) => { console.error("Canvas export failed", error); setExportBusy(false); window.alert("MyMind could not finish this export. Please try another format."); }); setContextMenu(null); }}
          onBack={() => changeStacking("back", contextMenu)}
          onFront={() => changeStacking("front", contextMenu)}
        />}
        <div className="canvas-floating-controls" onPointerDown={(event) => event.stopPropagation()}>
          {!publicView && <div className="undo-redo-controls" role="toolbar" aria-label="Undo and redo">
            <button aria-label="Undo" title="Undo · ⌘Z" disabled={!historyRef.current.past.length} onClick={() => applyHistory("undo")}><Undo2 size={18} /></button>
            <button aria-label="Redo" title="Redo · ⌘⇧Z" disabled={!historyRef.current.future.length} onClick={() => applyHistory("redo")}><Redo2 size={18} /></button>
          </div>}
          <div className="zoom-controls">
            {zoomMenuOpen && <div className="zoom-menu" role="menu" onPointerDown={(event) => event.stopPropagation()}>
              <button role="menuitem" onClick={zoomToContent}><span>Zoom to content</span><kbd>1</kbd></button>
              <button role="menuitem" disabled={!selectedBounds} onClick={() => zoomToBounds(selectedBounds)}><span>Zoom to selection</span><kbd>2</kbd></button>
              {[.5, .7, 1, 1.5, 2].map((value) => <button key={value} role="menuitem" className={Math.abs(zoom - value) < .01 ? "active" : ""} onClick={() => { zoomAtCenter(value); setZoomMenuOpen(false); }}><span>{Math.round(value * 100)}%</span><kbd>{value === .5 ? "5" : value === .7 ? "7" : value === 1 ? "0" : ""}</kbd></button>)}
            </div>}
            <button aria-label="Zoom out" title="Zoom out · ⌘−" onClick={() => zoomAtCenter(zoom - .1)}><MagnifyingGlassMinus size={18} /></button>
            <button className="zoom-value-button" aria-haspopup="menu" aria-expanded={zoomMenuOpen} onClick={() => setZoomMenuOpen((open) => !open)}>{Math.round(zoom * 100)}%</button>
            <button aria-label="Zoom in" title="Zoom in · ⌘+" onClick={() => zoomAtCenter(zoom + .1)}><MagnifyingGlassPlus size={18} /></button>
            <button title="Reset view" onClick={() => { setPan({ x: 80, y: 90 }); setZoom(.9); }}><ArrowsClockwise size={18} /></button>
          </div>
        </div>
        {!embedMode && <div className="canvas-hint">D draws · Shift straightens · Hold Space + drag to pan</div>}
        {feedback && <CanvasFeedback key={feedback.id} feedback={feedback} />}
        {mediaUpload && <MediaUploadStatus upload={mediaUpload} />}
      </main>

      {!embedMode && commentsOpen && <CommentsPanel comments={commentItems} onSelect={focusComment} onClose={() => setCommentsOpen(false)} />}
      {!embedMode && exportOpen && <ExportPanel scope={exportScope} setScope={setExportScope} hasSelection={selection.length > 0 || edgeSelection.length > 0 || drawingSelection.length > 0} ready={exportReady} busy={exportBusy} onDownload={() => exportReady && downloadBlob(exportReady.blob, exportReady.filename)} onClose={() => setExportOpen(false)} onExport={(format) => exportDiagram(format).catch((error) => { console.error("Canvas export failed", error); setExportBusy(false); window.alert("MyMind could not finish this export. Please try another format."); })} />}
    </div>

    {shareOpen && <ShareDialog document={document} url={shareUrl} publishing={saveState === "Saving…"} ready={saveState === "Saved"} onToggle={toggleShare} onToggleGuestEditing={toggleGuestEditing} onClose={() => setShareOpen(false)} />}
    {imageSourceOpen && <ImageSourceDialog onClose={() => setImageSourceOpen(false)} onChooseFile={() => imageInputRef.current?.click()} onAddUrl={addImageUrl} />}
    {linkOpen && <LinkDialog onClose={() => setLinkOpen(false)} onAdd={(url, displayMode) => { addLinkNode(url, displayMode); setLinkOpen(false); }} />}
    {shortcutsOpen && <ShortcutsDialog onClose={() => setShortcutsOpen(false)} />}
    {guestWelcomeOpen && <GuestWelcomeModal accessMode={publicView ? "viewer" : "editor"} onClose={() => setGuestWelcomeOpen(false)} />}
  </div>;
}

function GifImageNode({ node }) {
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [manualPlayback, setManualPlayback] = useState(null);
  const playing = manualPlayback === true || (manualPlayback === null && hovered);
  const captureFrame = useCallback(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image?.complete || !canvas) return;
    const width = image.naturalWidth || 1;
    const height = image.naturalHeight || 1;
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")?.drawImage(image, 0, 0, width, height);
  }, []);
  useEffect(() => { if (!playing) requestAnimationFrame(captureFrame); }, [captureFrame, playing]);
  return <span className={`image-node-viewport gif-node-viewport ${playing ? "is-playing" : "is-paused"}`} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <canvas ref={canvasRef} aria-hidden="true" />
    <img ref={imageRef} src={node.imageData} alt={node.label || "Canvas GIF"} draggable="false" onLoad={captureFrame} style={{ objectPosition: "50% 50%", transform: `scale(${node.cropZoom || 1})` }} />
    <button className="gif-playback-button" aria-label={playing ? "Pause GIF" : "Play GIF"} title={playing ? "Pause GIF" : "Play GIF"} onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); if (playing) { captureFrame(); setManualPlayback(false); } else setManualPlayback(true); }}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
  </span>;
}

function LinkThumbnail({ node }) {
  return <img src={node.thumbnail} alt="" draggable="false" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={(event) => {
    const index = Number(event.currentTarget.dataset.fallbackIndex || 0);
    const fallback = (node.thumbnailFallbacks || [])[index];
    if (fallback) {
      event.currentTarget.dataset.fallbackIndex = String(index + 1);
      event.currentTarget.src = fallback;
      return;
    }
    event.currentTarget.style.display = "none";
  }} />;
}

function CanvasNode({ node, hiddenConnectionCount, onShowHidden, selected, connecting, dropTarget, editing, hiding, onEdit, onSaveEdit, onCancelEdit, onTableChange, onChecklistChange, onChecklistDueDateChange, onPointerDown, onPortActivate, onContextMenu, onKeyDown }) {
  const tone = toneForNode(node);
  const shapeColors = accessibleShapeColors(tone.accent);
  const size = nodeDimensions(node);
  return <article className={`canvas-node ${node.type ? `node-type-${node.type}` : ""} ${node.isSvg ? "is-svg" : ""} ${node.cropAspect && node.cropAspect !== "original" ? "is-cropped" : ""} ${node.shape ? `shape-${node.shape}` : ""} ${selected ? "selected" : ""} ${connecting ? "connecting" : ""} ${dropTarget ? "connection-drop-target" : ""} ${editing ? "editing" : ""} ${hiding ? "is-vanishing" : ""}`} role="group" tabIndex="0" data-node-id={node.id} aria-label={`${node.label}. ${node.subtitle || ""}. Press Enter to select. Tab to reach a connection port.`} style={{ left: node.x, top: node.y, width: size.width, height: size.height, zIndex: node.stackLevel === "front" ? 12 : node.stackLevel === "back" ? 1 : undefined, transform: ["arrow", "basic-shape"].includes(node.type) ? `rotate(${node.rotation || 0}deg)` : undefined, "--node-accent": tone.accent, "--node-soft": tone.soft, "--shape-fill": tone.accent, "--shape-text": shapeColors.text, "--shape-muted": shapeColors.muted, "--text-size": `${node.fontSize || 24}px`, "--text-background": node.textBackground || "transparent", "--text-align": node.textAlign || "left" }} onPointerDown={(event) => onPointerDown(event, node)} onContextMenu={onContextMenu} onKeyDown={editing ? undefined : onKeyDown} onDoubleClick={(event) => { event.stopPropagation(); onEdit(); }}>
    {node.type === "image" && (node.isGif || node.mimeType === "image/gif" ? <GifImageNode node={node} /> : <span className="image-node-viewport"><img src={node.imageData} alt={node.label || "Canvas image"} draggable="false" style={{ objectPosition: "50% 50%", transform: `scale(${node.cropZoom || 1})` }} /></span>)}
    {node.type === "icon" && (() => { const HeroIcon = LucideIcons[node.iconName] || HeroOutlineIcons[node.iconName] || LucideIcons.SparklesIcon; return <HeroIcon className="standalone-icon" aria-hidden="true" />; })()}
    {isLineNode(node) && <LineShapeGraphic node={node} size={size} />}
    {node.type === "basic-shape" && node.shapeKind !== "line" && <BasicShapeGraphic node={node} size={size} />}
    {editing ? <InlineNodeEditor node={node} onSave={onSaveEdit} onCancel={onCancelEdit} /> : <>
      {node.type === "text" && <span className="text-node-copy">{node.label}</span>}
      {node.type === "basic-shape" && node.label && <span className="basic-shape-label">{node.label}</span>}
      {node.type === "code" && <div className="code-block-content">
        <div className="code-block-header"><Code size={14} /><span>{node.language || "Code"}</span></div>
        <pre><code>{node.label}</code></pre>
      </div>}
      {node.type === "table" && <TableNode node={node} onChange={onTableChange} selected={selected} />}
      {node.type === "document" && <DocumentFileNode node={node} />}
      {node.type === "checklist" && <ChecklistNode node={node} onChange={onChecklistChange} onDueDateChange={onChecklistDueDateChange} />}
      {node.type === "link" && (node.linkDisplay === "embed" ? <EmbeddedLinkNode node={node} /> : <div className="link-card-content">
        <div className={`link-card-thumbnail ${node.thumbnailKind === "favicon" ? "is-favicon" : ""} ${node.mediaKind ? "is-media" : ""}`}><GlobeHemisphereWest size={30} />{node.embedUrl && !node.thumbnail ? <iframe src={node.embedUrl} title={`${node.label} preview`} loading="lazy" tabIndex="-1" /> : <LinkThumbnail node={node} />}{node.mediaKind && <span className="media-play"><Play size={14} /></span>}</div>
        <div className="link-card-copy"><strong>{node.label}</strong><small>{node.subtitle}</small><span>{node.domain}</span></div>
        <a href={node.linkUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${node.label}`} title="Open link" onPointerDown={(event) => event.stopPropagation()} onDoubleClick={(event) => event.stopPropagation()}><OpenExternal size={17} /></a>
      </div>)}
      {!node.type && <>{node.icon && <span className="node-icon"><IconForNode name={node.icon} /></span>}<span className="node-copy"><strong>{node.label}</strong><small>{node.subtitle}</small></span></>}
    </>}
    {nodeAllowsConnections(node) && !['image', 'icon', 'link'].includes(node.type) && ["top", "right", "bottom", "left"].map((side) => <button key={side} type="button" className={`node-port ${side}`} data-port={side} aria-label={`Connect from ${side} of ${node.label}`} title={`Connect from ${side}`} onKeyDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); if (event.detail === 0) onPortActivate?.(side); }} />)}
    {hiddenConnectionCount > 0 && <button className="hidden-connections-badge" aria-label={`Show ${hiddenConnectionCount} hidden ${hiddenConnectionCount === 1 ? "connection" : "connections"}`} title="Show hidden connections" onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); onShowHidden(); }}>+{hiddenConnectionCount}</button>}
  </article>;
}

function ChecklistNode({ node, onChange, onDueDateChange }) {
  const listRef = useRef(null);
  const dueDateButtonRef = useRef(null);
  const dueDatePickerRef = useRef(null);
  const items = Array.isArray(node.items) && node.items.length ? node.items : [{ id: "task-empty", text: "", completed: false }];
  const completedCount = items.filter((item) => item.completed).length;
  const dueDate = node.dueDate || items.find((item) => item.dueDate)?.dueDate || "";
  const today = todayDateKey();
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [calendarPosition, setCalendarPosition] = useState({ left: 8, top: 8 });
  const positionDatePicker = () => {
    const rect = dueDateButtonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(264, window.innerWidth - 16);
    const height = 312;
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.right - width));
    const below = rect.bottom + 8;
    const top = below + height <= window.innerHeight - 8 ? below : Math.max(8, rect.top - height - 8);
    setCalendarPosition({ left, top });
  };
  const selectDueDate = (value) => {
    onDueDateChange?.(value);
    setDatePickerOpen(false);
    dueDateButtonRef.current?.focus();
  };
  const commit = (nextItems) => onChange?.(nextItems);
  const focusTask = (taskId) => window.requestAnimationFrame(() => {
    const row = Array.from(listRef.current?.querySelectorAll("[data-task-id]") || []).find((item) => item.dataset.taskId === taskId);
    row?.querySelector('input[type="text"]')?.focus();
  });
  const updateTask = (index, patch) => commit(items.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item));
  const addTaskAfter = (index) => {
    if (!onChange) return;
    const task = { id: uid("task"), text: "", completed: false };
    const nextItems = [...items];
    nextItems.splice(index + 1, 0, task);
    commit(nextItems);
    focusTask(task.id);
  };
  const removeTask = (index) => {
    if (!onChange) return;
    if (items.length === 1) {
      commit([{ ...items[0], text: "", completed: false }]);
      return;
    }
    const focusId = items[Math.max(0, index - 1)]?.id;
    commit(items.filter((_, itemIndex) => itemIndex !== index));
    if (focusId) focusTask(focusId);
  };
  const openDueDatePicker = () => {
    if (datePickerOpen) { setDatePickerOpen(false); return; }
    const initialDate = dueDate ? new Date(`${dueDate}T00:00:00`) : new Date();
    setCalendarMonth(new Date(initialDate.getFullYear(), initialDate.getMonth(), 1));
    positionDatePicker();
    setDatePickerOpen(true);
  };
  useEffect(() => {
    if (!datePickerOpen) return undefined;
    const closeOnOutsidePointerDown = (event) => {
      if (dueDatePickerRef.current?.contains(event.target) || dueDateButtonRef.current?.contains(event.target)) return;
      setDatePickerOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setDatePickerOpen(false);
      dueDateButtonRef.current?.focus();
    };
    window.document.addEventListener("pointerdown", closeOnOutsidePointerDown, true);
    window.addEventListener("keydown", closeOnEscape, true);
    window.addEventListener("resize", positionDatePicker);
    window.addEventListener("scroll", positionDatePicker, true);
    return () => {
      window.document.removeEventListener("pointerdown", closeOnOutsidePointerDown, true);
      window.removeEventListener("keydown", closeOnEscape, true);
      window.removeEventListener("resize", positionDatePicker);
      window.removeEventListener("scroll", positionDatePicker, true);
    };
  }, [datePickerOpen]);
  const monthStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
  const calendarStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1 - monthStart.getDay());
  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStart.getFullYear(), calendarStart.getMonth(), calendarStart.getDate() + index);
    return { date, key: localDateKey(date), inMonth: date.getMonth() === calendarMonth.getMonth() };
  });
  const monthLabel = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(calendarMonth);
  const weekdayLabels = Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat("en", { weekday: "short" }).format(new Date(2023, 0, 1 + index)));

  return <div className="checklist-card-content">
    <div className="checklist-card-header" title="Drag to move this list"><LucideIcons.ListChecks size={14} /><strong>{node.label || "Task list"}</strong>
      {(onDueDateChange || dueDate) && <span className="checklist-card-due-control" onPointerDown={(event) => event.stopPropagation()}>
        <button ref={dueDateButtonRef} type="button" className={`checklist-card-due-date ${dueDate ? "has-date" : ""} ${completedCount < items.length && dueDate && dueDate < today ? "is-overdue" : ""}`} title={dueDate ? `Change due date · ${formatTaskDueDate(dueDate)}` : "Set list due date"} aria-label={dueDate ? `Change due date for ${node.label || "task list"}, currently ${formatTaskDueDate(dueDate)}` : `Set due date for ${node.label || "task list"}`} aria-haspopup="dialog" aria-expanded={datePickerOpen} onClick={openDueDatePicker}>
          <CalendarDaysIcon width="13" aria-hidden="true" /><span>{formatTaskDueDate(dueDate) || "Due"}</span>
        </button>
      </span>}
      <small>{completedCount}/{items.length}</small>
    </div>
    <div ref={listRef} className="checklist-items" role="list" aria-label={node.label || "Task list"} onPointerDown={(event) => event.stopPropagation()} onDoubleClick={(event) => event.stopPropagation()} onWheel={(event) => event.stopPropagation()}>
      {items.map((item, index) => <div key={item.id} data-task-id={item.id} className={`checklist-item ${item.completed ? "completed" : ""}`} role="listitem">
        <input type="checkbox" checked={Boolean(item.completed)} disabled={!onChange} aria-label={`Mark ${item.text || `task ${index + 1}`} ${item.completed ? "incomplete" : "complete"}`} onChange={(event) => updateTask(index, { completed: event.target.checked })} />
        <input type="text" value={item.text || ""} readOnly={!onChange} placeholder="Add a task" aria-label={`Task ${index + 1}`} autoFocus={Boolean(onChange && index === 0 && !item.text)} onChange={(event) => updateTask(index, { text: event.target.value.slice(0, 500) })} onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); addTaskAfter(index); }
          if (event.key === "Backspace" && !item.text && items.length > 1) { event.preventDefault(); removeTask(index); }
          if (event.key === "Escape") event.currentTarget.blur();
        }} />
        {onChange && <button type="button" aria-label={`Delete task ${index + 1}`} title="Delete task" onClick={() => removeTask(index)}><X size={12} /></button>}
      </div>)}
      {onChange && <button type="button" className="checklist-add-task" onClick={() => addTaskAfter(items.length - 1)}><Plus size={13} /> Add task</button>}
    </div>
    {datePickerOpen && onDueDateChange && createPortal(<div ref={dueDatePickerRef} className="task-date-picker" role="dialog" aria-label={`Choose due date for ${node.label || "task list"}`} style={{ left: calendarPosition.left, top: calendarPosition.top }} onPointerDown={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); setDatePickerOpen(false); dueDateButtonRef.current?.focus(); } }}>
      <div className="task-date-picker-header"><button type="button" aria-label="Previous month" title="Previous month" onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() - 1, 1))}><LucideIcons.ChevronLeft size={16} /></button><strong>{monthLabel}</strong><button type="button" aria-label="Next month" title="Next month" onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() + 1, 1))}><LucideIcons.ChevronRight size={16} /></button></div>
      <div className="task-date-picker-weekdays" aria-hidden="true">{weekdayLabels.map((label, index) => <span key={`${label}-${index}`}>{label.slice(0, 1)}</span>)}</div>
      <div className="task-date-picker-days">{calendarDays.map(({ date, key, inMonth }) => <button key={key} type="button" className={`${inMonth ? "" : "outside-month"} ${key === today ? "today" : ""} ${key === dueDate ? "selected" : ""}`} autoFocus={key === (dueDate || today)} aria-label={new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date)} aria-pressed={key === dueDate} onClick={() => selectDueDate(key)}>{date.getDate()}</button>)}</div>
      <div className="task-date-picker-footer"><button type="button" className="task-date-picker-clear" disabled={!dueDate} onClick={() => selectDueDate("")}>Clear</button><button type="button" className="task-date-picker-today" onClick={() => selectDueDate(today)}>Today</button></div>
    </div>, window.document.body)}
  </div>;
}

function TableNode({ node, onChange, selected }) {
  const contentRef = useRef(null);
  const contextMenuRef = useRef(null);
  const resizeRef = useRef(null);
  const [contextMenu, setContextMenu] = useState(null);
  const rows = Array.isArray(node.rows) && node.rows.length ? node.rows : [["Column 1"]];
  const columnCount = Math.max(1, ...rows.map((row) => row.length));
  const tableNodeWidth = nodeDimensions(node).width;
  const defaultColumnWidth = Math.max(128, (tableNodeWidth - 2) / columnCount);
  const columnWidths = Array.from({ length: columnCount }, (_, index) => Math.max(96, Math.min(720, Number(node.columnWidths?.[index]) || defaultColumnWidth)));
  const rowHeights = Array.from({ length: rows.length }, (_, index) => Math.max(38, Math.min(360, Number(node.rowHeights?.[index]) || (index === 0 ? 46 : 58))));
  const tableContentWidth = columnWidths.reduce((total, width) => total + width, 0);
  useEffect(() => {
    if (selected) return;
    const activeElement = window.document.activeElement;
    if (contentRef.current?.contains(activeElement) && activeElement instanceof HTMLElement) activeElement.blur();
  }, [selected]);
  useEffect(() => {
    if (!contextMenu) return undefined;
    const close = () => setContextMenu(null);
    const closeOnEscape = (event) => { if (event.key === "Escape") close(); };
    const focusMenu = window.requestAnimationFrame(() => contextMenuRef.current?.querySelector("button")?.focus());
    window.document.addEventListener("pointerdown", close);
    window.addEventListener("keydown", closeOnEscape);
    return () => { window.cancelAnimationFrame(focusMenu); window.document.removeEventListener("pointerdown", close); window.removeEventListener("keydown", closeOnEscape); };
  }, [contextMenu]);
  const updateCell = (rowIndex, columnIndex, value) => {
    if (!onChange) return;
    onChange({ rows: rows.map((row, currentRow) => currentRow === rowIndex ? Array.from({ length: columnCount }, (_, currentColumn) => currentColumn === columnIndex ? value : row[currentColumn] || "") : row) });
  };
  const addRow = () => onChange?.({ rows: [...rows, Array.from({ length: columnCount }, () => "")], rowHeights: [...rowHeights, 58] });
  const addColumn = () => onChange?.({ rows: rows.map((row, rowIndex) => [...Array.from({ length: columnCount }, (_, columnIndex) => row[columnIndex] || ""), rowIndex === 0 ? `Column ${columnCount + 1}` : ""]), columnTones: [...(node.columnTones || []), null], columnWidths: [...columnWidths, Math.max(128, Math.min(240, defaultColumnWidth))] });
  const resizeColumnBy = (index, delta) => {
    const nextWidths = [...columnWidths];
    nextWidths[index] = Math.max(96, Math.min(720, nextWidths[index] + delta));
    onChange?.({ columnWidths: nextWidths });
  };
  const resizeRowBy = (index, delta) => {
    const nextHeights = [...rowHeights];
    nextHeights[index] = Math.max(38, Math.min(360, nextHeights[index] + delta));
    onChange?.({ rowHeights: nextHeights });
  };
  const startResize = (event, type, index) => {
    if (!onChange) return;
    event.preventDefault();
    event.stopPropagation();
    const content = contentRef.current;
    const bounds = content?.getBoundingClientRect();
    if (!content || !bounds) return;
    resizeRef.current = {
      type,
      index,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      initial: type === "column" ? columnWidths[index] : rowHeights[index],
      scaleX: bounds.width / Math.max(1, content.offsetWidth),
      scaleY: bounds.height / Math.max(1, content.offsetHeight),
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const moveResize = (event) => {
    const resize = resizeRef.current;
    if (!resize || resize.pointerId !== event.pointerId) return;
    event.preventDefault();
    if (resize.type === "column") {
      const nextWidths = [...columnWidths];
      nextWidths[resize.index] = Math.max(96, Math.min(720, resize.initial + (event.clientX - resize.startX) / Math.max(.01, resize.scaleX)));
      onChange?.({ columnWidths: nextWidths });
    } else {
      const nextHeights = [...rowHeights];
      nextHeights[resize.index] = Math.max(38, Math.min(360, resize.initial + (event.clientY - resize.startY) / Math.max(.01, resize.scaleY)));
      onChange?.({ rowHeights: nextHeights });
    }
  };
  const endResize = (event) => {
    if (resizeRef.current?.pointerId !== event.pointerId) return;
    resizeRef.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };
  const openContextMenu = (event, type, index) => {
    if (!onChange) return;
    event.preventDefault();
    event.stopPropagation();
    const content = contentRef.current;
    const bounds = content?.getBoundingClientRect();
    if (!content || !bounds) return;
    const scaleX = bounds.width / Math.max(1, content.offsetWidth);
    const scaleY = bounds.height / Math.max(1, content.offsetHeight);
    setContextMenu({ type, index, x: Math.max(8, Math.min(content.offsetWidth - 188, (event.clientX - bounds.left) / scaleX)), y: Math.max(42, Math.min(content.offsetHeight - 220, (event.clientY - bounds.top) / scaleY)) });
  };
  const deleteContextTarget = () => {
    if (!contextMenu) return;
    if (contextMenu.type === "column") {
      if (columnCount <= 1) return;
      onChange?.({ rows: rows.map((row) => row.filter((_, index) => index !== contextMenu.index)), columnTones: (node.columnTones || []).filter((_, index) => index !== contextMenu.index), columnWidths: columnWidths.filter((_, index) => index !== contextMenu.index) });
    } else {
      onChange?.({ rows: rows.filter((_, index) => index !== contextMenu.index), rowTones: (node.rowTones || []).filter((_, index) => index !== contextMenu.index), rowHeights: rowHeights.filter((_, index) => index !== contextMenu.index) });
    }
    setContextMenu(null);
  };
  const setContextTone = (toneName) => {
    if (!contextMenu) return;
    if (contextMenu.type === "column") {
      const columnTones = Array.from({ length: columnCount }, (_, index) => node.columnTones?.[index] || null);
      columnTones[contextMenu.index] = toneName;
      onChange?.({ columnTones });
    } else {
      const rowTones = Array.from({ length: rows.length }, (_, index) => node.rowTones?.[index] || null);
      rowTones[contextMenu.index] = toneName;
      onChange?.({ rowTones });
    }
    setContextMenu(null);
  };
  return <div ref={contentRef} className="table-node-content">
    <div className="table-node-header"><LucideIcons.Table2 size={14} /><strong>{node.label || "Spreadsheet"}</strong><small>{Math.max(0, rows.length - 1)} rows · {columnCount} cols</small>
      {onChange && <div className="table-node-actions" onPointerDown={(event) => event.stopPropagation()}>
        <button type="button" title="Add row" aria-label="Add table row" onClick={addRow}><Plus size={12} /><span>Row</span></button>
        <button type="button" title="Add column" aria-label="Add table column" onClick={addColumn}><Plus size={12} /><span>Column</span></button>
      </div>}
    </div>
    <div className="table-node-scroll" tabIndex="0" role="region" aria-label={`${node.label || "Spreadsheet"} data. Scroll horizontally and vertically. Column widths and row heights can be resized.`} onPointerDown={(event) => event.stopPropagation()} onWheel={(event) => event.stopPropagation()}>
      <table style={{ width: tableContentWidth }}><colgroup>{columnWidths.map((width, index) => <col key={index} style={{ width }} />)}</colgroup><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex} style={{ height: rowHeights[rowIndex] }}>{Array.from({ length: columnCount }, (_, columnIndex) => row[columnIndex] || "").map((cell, columnIndex) => {
        const Cell = rowIndex === 0 ? "th" : "td";
        const toneName = rowIndex > 0 && node.rowTones?.[rowIndex] ? node.rowTones[rowIndex] : node.columnTones?.[columnIndex];
        const tone = toneName ? palette[toneName] : null;
        return <Cell key={columnIndex} style={{ ...(tone ? { "--table-column": tone.soft, "--table-column-strong": tone.accent } : {}), width: columnWidths[columnIndex], height: rowHeights[rowIndex] }} onContextMenu={(event) => openContextMenu(event, rowIndex === 0 ? "column" : "row", rowIndex === 0 ? columnIndex : rowIndex)}>{onChange ? <textarea aria-label={`Row ${rowIndex + 1}, column ${columnIndex + 1}`} value={cell} rows="1" spellCheck="false" onChange={(event) => updateCell(rowIndex, columnIndex, event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") event.currentTarget.blur(); }} /> : <span>{cell}</span>}
          {onChange && rowIndex === 0 && <button type="button" className="table-column-resize-handle" aria-label={`Resize column ${columnIndex + 1}`} title="Drag to resize column" onPointerDown={(event) => startResize(event, "column", columnIndex)} onPointerMove={moveResize} onPointerUp={endResize} onPointerCancel={endResize} onKeyDown={(event) => { if (["ArrowLeft", "ArrowRight"].includes(event.key)) { event.preventDefault(); resizeColumnBy(columnIndex, event.key === "ArrowLeft" ? -8 : 8); } }} />}
          {onChange && columnIndex === 0 && <button type="button" className="table-row-resize-handle" style={{ "--table-row-handle-width": `${tableContentWidth}px` }} aria-label={`Resize row ${rowIndex === 0 ? "header" : rowIndex}`} title="Drag to resize row" onPointerDown={(event) => startResize(event, "row", rowIndex)} onPointerMove={moveResize} onPointerUp={endResize} onPointerCancel={endResize} onKeyDown={(event) => { if (["ArrowUp", "ArrowDown"].includes(event.key)) { event.preventDefault(); resizeRowBy(rowIndex, event.key === "ArrowUp" ? -8 : 8); } }} />}
        </Cell>;
      })}</tr>)}</tbody></table>
    </div>
    {contextMenu && <div ref={contextMenuRef} className="table-cell-context-menu" role="menu" aria-label={`${contextMenu.type === "column" ? "Column" : "Row"} actions`} style={{ left: contextMenu.x, top: contextMenu.y }} onPointerDown={(event) => event.stopPropagation()}>
      <strong>{contextMenu.type === "column" ? `Column ${contextMenu.index + 1}` : `Row ${contextMenu.index}`}</strong>
      <span>Background colour</span>
      <div className="table-context-colors" role="group" aria-label="Background colour">
        <button type="button" role="menuitem" className="clear" aria-label="Clear background colour" title="No colour" onClick={() => setContextTone(null)} />
        {Object.entries(palette).map(([name, tone]) => <button key={name} type="button" role="menuitem" aria-label={`${name} background`} title={name} style={{ "--swatch": tone.soft, "--swatch-border": tone.accent }} onClick={() => setContextTone(name)} />)}
      </div>
      <button type="button" className="table-context-delete" role="menuitem" disabled={contextMenu.type === "column" && columnCount <= 1} onClick={deleteContextTarget}><Trash size={14} /> Delete {contextMenu.type}</button>
    </div>}
  </div>;
}

function DocumentFileNode({ node }) {
  const isPdf = node.documentKind === "pdf";
  const paragraphs = String(node.documentText || "").split(/\n{2,}/).filter(Boolean);
  let absoluteFileUrl = "";
  try { absoluteFileUrl = node.fileUrl ? new URL(node.fileUrl, window.location.origin).href : ""; }
  catch { absoluteFileUrl = node.fileUrl || ""; }
  const externallyReachable = absoluteFileUrl && /^https:/i.test(absoluteFileUrl) && !["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
  const officePreviewUrl = !isPdf && externallyReachable ? `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(absoluteFileUrl)}` : "";
  const viewerUrl = isPdf && absoluteFileUrl ? `${absoluteFileUrl}#toolbar=1&navpanes=0&view=FitH` : officePreviewUrl;
  const [viewerLoaded, setViewerLoaded] = useState(false);
  useEffect(() => setViewerLoaded(false), [viewerUrl]);
  return <div className={`document-file-content is-${isPdf ? "pdf" : "word"}`}>
    <div className="document-file-header" title="Drag to move this document">
      {isPdf ? <LucideIcons.FileType2 size={15} /> : <LucideIcons.FileText size={15} />}
      <strong>{node.fileName || node.label || (isPdf ? "PDF document" : "Word document")}</strong>
      <span>{isPdf ? "PDF" : "WORD"}</span>
      {node.fileUrl && <a href={node.fileUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${node.fileName || node.label}`} title="Open original file" onPointerDown={(event) => event.stopPropagation()}><OpenExternal size={14} /></a>}
    </div>
    {viewerUrl ? <div className="document-frame-viewer">{!viewerLoaded && <div className="document-viewer-loading" role="status"><LucideIcons.LoaderCircle size={22} /><span>Loading preview…</span></div>}<iframe className={isPdf ? "document-pdf-frame" : "document-office-frame"} src={viewerUrl} title={`${node.fileName || (isPdf ? "PDF document" : "Word document")} preview`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setViewerLoaded(true)} /></div> : <div className="document-word-preview" tabIndex="0" role="region" aria-label={`${node.fileName || "Word document"} preview`} onPointerDown={(event) => event.stopPropagation()} onWheel={(event) => event.stopPropagation()}>
      {paragraphs.length ? paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>) : <div className="document-preview-message"><LucideIcons.FileText size={30} /><strong>{node.fileName || "Word document"}</strong><span>A preview is unavailable for older .doc files. Open the original document to read it.</span></div>}
    </div>}
  </div>;
}

function BasicShapeGraphic({ node, size }) {
  const common = { fill: node.fillColor || "#eef1ff", stroke: node.outlineColor || "#5367ef", strokeWidth: 3, vectorEffect: "non-scaling-stroke" };
  const inset = 0;
  return <svg className="basic-shape-graphic" viewBox={`0 0 ${size.width} ${size.height}`} aria-hidden="true">
    {node.shapeKind === "circle" && <ellipse cx={size.width / 2} cy={size.height / 2} rx={Math.max(1, size.width / 2 - inset)} ry={Math.max(1, size.height / 2 - inset)} {...common} />}
    {node.shapeKind === "triangle" && <polygon points={`${size.width / 2},${inset} ${size.width - inset},${size.height - inset} ${inset},${size.height - inset}`} {...common} />}
    {!["line", "circle", "triangle"].includes(node.shapeKind) && <rect x="0" y="0" width={size.width} height={size.height} rx={node.shapeKind === "square" ? 5 : 9} {...common} />}
  </svg>;
}

function LineShapeGraphic({ node, size }) {
  const geometry = lineGeometry(node, size);
  const stroke = lineStrokeColor(node);
  const markerKey = String(node.id || "line").replace(/[^a-z0-9_-]/gi, "-");
  const arrowId = `line-arrow-${markerKey}`;
  const circleId = `line-circle-${markerKey}`;
  const marker = (side) => {
    const shape = lineEndpointShape(node, side);
    if (shape === "arrow") return `url(#${arrowId})`;
    if (shape === "circle") return `url(#${circleId})`;
    return undefined;
  };
  return <svg className={`arrow-shape line-shape ${node.lineStyle === "dashed" ? "dashed" : ""}`} viewBox={`0 0 ${size.width} ${size.height}`} aria-hidden="true">
    <defs>
      <marker id={arrowId} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill={stroke} /></marker>
      <marker id={circleId} markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><circle cx="4.5" cy="4.5" r="3.2" fill="#fff" stroke={stroke} strokeWidth="1.5" /></marker>
    </defs>
    <path className="line-shape-path" d={geometry.path} fill="none" stroke={stroke} strokeWidth={node.strokeWidth || (node.type === "arrow" ? 3 : 3)} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" markerStart={marker("start")} markerEnd={marker("end")} />
  </svg>;
}

function EmbeddedLinkNode({ node }) {
  const [embedStatus, setEmbedStatus] = useState("checking");
  useEffect(() => {
    let active = true;
    apiRequest("embed-check", { url: node.linkUrl })
      .then((result) => { if (active) setEmbedStatus(result.embeddable === false ? "blocked" : "allowed"); })
      .catch(() => { if (active) setEmbedStatus("allowed"); });
    return () => { active = false; };
  }, [node.linkUrl]);

  return <div className="link-embed-content">
    <div className="link-embed-bar" title="Drag this bar to move the iframe">
      <span className="link-embed-drag-handle"><Hand size={12} /> Drag to move</span>
      <span className="link-embed-title">{node.label || node.domain}</span>
      <a href={node.linkUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${node.label}`} title="Open in a new tab" onPointerDown={(event) => event.stopPropagation()}><OpenExternal size={14} /></a>
    </div>
    {embedStatus === "checking" && <div className="link-embed-message" role="status"><GlobeHemisphereWest size={24} /><strong>Checking this website…</strong></div>}
    {embedStatus === "blocked" && <div className="link-embed-message is-blocked" role="status"><GlobeHemisphereWest size={25} /><strong>This website blocks iframe embedding</strong><p>Open it in a new tab, or switch this element to a preview card.</p><a href={node.linkUrl} target="_blank" rel="noopener noreferrer"><OpenExternal size={14} /> Open website</a></div>}
    {embedStatus === "allowed" && <iframe src={node.linkUrl} title={node.label || `Embedded ${node.domain}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" sandbox="allow-forms allow-popups allow-presentation allow-same-origin allow-scripts" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" />}
  </div>;
}

function InlineNodeEditor({ node, onSave, onCancel }) {
  const [label, setLabel] = useState(node.label || "");
  const [subtitle, setSubtitle] = useState(node.subtitle || "");
  const [icon, setIcon] = useState(node.icon === "lightbulb" ? "brain" : node.icon);
  const finishedRef = useRef(false);
  const suggestedIcon = recommendedIconFor(`${label} ${subtitle}`);
  const suggestedChoice = iconChoices.find((choice) => choice.id === suggestedIcon);
  const save = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onSave({ label: node.type === "code" ? label || "// Add your code here" : node.type === "text" ? label || "Text" : label.trim() || "Untitled node", subtitle: subtitle.trim(), ...(node.type === "text" ? growTextDimensions(node, label) : {}), ...(!node.type ? { icon } : {}) });
  };
  const cancel = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onCancel();
  };
  const previewText = (event) => {
    const nextLabel = event.target.value;
    setLabel(nextLabel);
    const size = growTextDimensions(node, nextLabel);
    const canvasNode = event.currentTarget.closest(".canvas-node");
    if (canvasNode) {
      canvasNode.style.width = `${size.width}px`;
      canvasNode.style.height = `${size.height}px`;
    }
  };
  const onCodeKeyDown = (event) => {
    if (event.key === "Escape") { event.preventDefault(); save(); return; }
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") { event.preventDefault(); save(); return; }
    if (event.key !== "Tab") return;
    event.preventDefault();
    const start = event.currentTarget.selectionStart;
    const end = event.currentTarget.selectionEnd;
    setLabel(`${label.slice(0, start)}  ${label.slice(end)}`);
    requestAnimationFrame(() => event.currentTarget.setSelectionRange(start + 2, start + 2));
  };
  const editorClass = node.type === "text" ? "text-only" : node.type === "code" ? "code-only" : node.type === "basic-shape" ? "shape-only" : "";
  return <form className={`inline-node-editor ${editorClass}`} onSubmit={(event) => { event.preventDefault(); save(); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) save(); }} onPointerDown={(event) => event.stopPropagation()} onDoubleClick={(event) => event.stopPropagation()}>
    {node.type === "code" ? <textarea autoFocus aria-label="Edit code block" value={label} wrap="off" spellCheck="false" onFocus={(event) => { if (label === "// Add your code here") event.currentTarget.select(); }} onChange={(event) => setLabel(event.target.value)} onKeyDown={onCodeKeyDown} /> : node.type === "text" ? <textarea autoFocus aria-label="Edit text" value={label} wrap="soft" onFocus={(event) => { if (node.textFit === "auto" && label === "Add text") event.currentTarget.select(); }} onChange={previewText} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); save(); } }} /> : <input autoFocus aria-label={node.type === "basic-shape" ? "Shape text" : "Node title"} value={label} onFocus={(event) => node.type === "basic-shape" && event.currentTarget.select()} onChange={(event) => setLabel(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); cancel(); } }} />}
    {!["text", "code", "basic-shape"].includes(node.type) && <textarea aria-label="Node description" value={subtitle} placeholder="Add a description" rows="2" onChange={(event) => setSubtitle(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); cancel(); } if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); save(); } }} />}
    {!node.type && label.trim().length >= 2 && suggestedIcon !== icon && <button type="button" className="inline-icon-suggestion" onClick={() => setIcon(suggestedIcon)} title={`Use ${suggestedChoice?.label || "suggested"} icon`}><IconForNode name={suggestedIcon} size={15} /><span>Suggested: {suggestedChoice?.label}</span></button>}
  </form>;
}

function AnnotationMarker({ annotation, selected, draggable, onDragStart, onSelect }) {
  return <button className={`annotation-marker ${selected ? "selected" : ""} ${draggable ? "draggable" : ""}`} style={{ left: annotation.x, top: annotation.y }} aria-label={`Annotation ${annotation.number}: ${annotation.comment}`} title={draggable ? `Annotation ${annotation.number} · drag to move` : `Annotation ${annotation.number}`} onPointerDown={(event) => { event.stopPropagation(); if (draggable) onDragStart(event); }} onClick={(event) => { event.stopPropagation(); onSelect(); }}><span>{annotation.number}</span></button>;
}

function formatCommentTime(date) {
  if (!date || Number.isNaN(date.valueOf())) return "Just now";
  const seconds = Math.max(0, Math.round((Date.now() - date.valueOf()) / 1000));
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return date.toLocaleDateString();
}

function resizeTextarea(event) {
  event.currentTarget.style.height = "auto";
  event.currentTarget.style.height = `${event.currentTarget.scrollHeight}px`;
}

function AnnotationInspector({ annotation, publicView, canEdit, canEditReply, onUpdate, onDelete, onReply, onUpdateReply, onDeleteReply, onClose, floating = false, style }) {
  const created = annotation.createdAt ? new Date(annotation.createdAt) : null;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(annotation.comment || "");
  const [reply, setReply] = useState("");
  const [replyAuthor, setReplyAuthor] = useState(publicView ? "Guest" : "Christine");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setEditing(false); setDraft(annotation.comment || ""); setReply(""); setError(""); }, [annotation.id, annotation.comment]);
  const saveComment = async () => {
    if (!draft.trim()) { setError("A comment cannot be empty."); return; }
    setBusy(true); setError("");
    try { await onUpdate(draft.trim()); setEditing(false); }
    catch (saveError) { setError(saveError?.message || "The comment could not be updated."); }
    finally { setBusy(false); }
  };
  const submitReply = async () => {
    if (!reply.trim()) { setError("Write a reply first."); return; }
    setBusy(true); setError("");
    try { await onReply({ comment: reply.trim(), author: replyAuthor.trim() || "Guest" }); setReply(""); }
    catch (saveError) { setError(saveError?.message || "The reply could not be added."); }
    finally { setBusy(false); }
  };
  return <aside className={`inspector annotation-inspector ${floating ? "floating-annotation-panel" : ""}`} style={style} aria-label={`Annotation ${annotation.number}`} onPointerDown={(event) => event.stopPropagation()}>
    <div className="annotation-panel-header"><h2>Comment</h2><button className="icon-button compact-close" aria-label="Close comment panel" onClick={onClose}><X size={14} /></button></div>
    <article className="annotation-entry root-annotation-entry">
      <div className="annotation-author"><span>{String(annotation.author || "Guest").slice(0, 1).toUpperCase()}</span><div><strong>{annotation.author || "Guest"}</strong><small>{formatCommentTime(created)}{annotation.editedAt ? " · edited" : ""}</small></div></div>
      {editing ? <form className="annotation-edit-form" onSubmit={(event) => { event.preventDefault(); saveComment(); }}>
      <textarea autoFocus value={draft} maxLength="1000" aria-label="Edit annotation comment" onChange={(event) => { setDraft(event.target.value); setError(""); }} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); setDraft(annotation.comment || ""); setEditing(false); } }} />
      <div><button type="button" className="text-button" onClick={() => { setDraft(annotation.comment || ""); setEditing(false); }}>Cancel</button><button className="primary-button" disabled={busy || !draft.trim()}>Save</button></div>
      </form> : <p className="annotation-comment">{annotation.comment}</p>}
      {canEdit && !editing && <div className="annotation-owner-actions"><button className="icon-action" aria-label="Edit comment" title="Edit" onClick={() => setEditing(true)}><Pen size={14} /></button><button className="icon-action danger" aria-label="Delete comment" title="Delete" onClick={async () => { if (!window.confirm("Delete this annotation and all its replies?")) return; setBusy(true); try { await onDelete(); } catch (deleteError) { setError(deleteError?.message || "The annotation could not be deleted."); setBusy(false); } }} disabled={busy}><Trash size={14} /></button></div>}
    </article>
    <section className="annotation-thread" aria-label="Comment replies">
      {(annotation.replies || []).length ? <div className="reply-list">{annotation.replies.map((item) => <AnnotationReply key={item.id} reply={item} canEdit={canEditReply(item.id)} onUpdate={(comment) => onUpdateReply(item.id, comment)} onDelete={() => onDeleteReply(item.id)} />)}</div> : <p className="thread-empty">No replies yet.</p>}
      <form className="reply-form" onSubmit={(event) => { event.preventDefault(); submitReply(); }}>
        {publicView && <input value={replyAuthor} maxLength="80" aria-label="Your name" placeholder="Your name" onChange={(event) => setReplyAuthor(event.target.value)} />}
        <div className="reply-composer"><textarea rows="1" value={reply} maxLength="1000" aria-label="Reply to comment" placeholder="Reply" onInput={resizeTextarea} onChange={(event) => { setReply(event.target.value); setError(""); }} /><button className="primary-button" aria-label="Post reply" title="Post reply" disabled={busy || !reply.trim()}><ArrowUp size={16} /></button></div>
      </form>
    </section>
    {error && <p className="field-error" role="alert">{error}</p>}
    <p className="inspector-help">Drag your numbered annotation to reposition it. Press A to add another.</p>
  </aside>;
}

function AnnotationReply({ reply, canEdit, onUpdate, onDelete }) {
  const created = reply.createdAt ? new Date(reply.createdAt) : null;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(reply.comment || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setDraft(reply.comment || ""); }, [reply.comment]);
  const save = async () => {
    if (!draft.trim()) { setError("A reply cannot be empty."); return; }
    setBusy(true); setError("");
    try { await onUpdate(draft.trim()); setEditing(false); }
    catch (saveError) { setError(saveError?.message || "The reply could not be updated."); }
    finally { setBusy(false); }
  };
  return <article className="annotation-reply annotation-entry">
    <div className="annotation-author"><span>{String(reply.author || "Guest").slice(0, 1).toUpperCase()}</span><div><strong>{reply.author || "Guest"}</strong><small>{formatCommentTime(created)}{reply.editedAt ? " · edited" : ""}</small></div></div>
    {editing ? <form onSubmit={(event) => { event.preventDefault(); save(); }}><textarea autoFocus value={draft} maxLength="1000" aria-label="Edit reply" onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); setDraft(reply.comment || ""); setEditing(false); } }} /><div className="reply-actions"><button type="button" className="text-button" onClick={() => setEditing(false)}>Cancel</button><button className="text-button" disabled={busy || !draft.trim()}>Save</button></div></form> : <p>{reply.comment}</p>}
    {canEdit && !editing && <div className="reply-actions"><button className="icon-action" aria-label="Edit reply" title="Edit" onClick={() => setEditing(true)}><Pen size={14} /></button><button className="icon-action danger" aria-label="Delete reply" title="Delete" disabled={busy} onClick={async () => { if (!window.confirm("Delete this reply?")) return; setBusy(true); try { await onDelete(); } catch (deleteError) { setError(deleteError?.message || "The reply could not be deleted."); setBusy(false); } }}><Trash size={14} /></button></div>}
    {error && <p className="field-error" role="alert">{error}</p>}
  </article>;
}

function AnnotationDialog({ publicView, onClose, onAdd, style }) {
  const [author, setAuthor] = useState(publicView ? "Guest" : "Christine");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useModalKeyboard(onClose);
  const submit = async () => {
    if (!comment.trim()) { setError("Add a comment for this annotation."); return; }
    setBusy(true);
    setError("");
    try { await onAdd({ comment: comment.trim(), author: author.trim() || "Guest" }); }
    catch (saveError) { setError(saveError?.message || "The comment could not be saved."); }
    finally { setBusy(false); }
  };
  return <form className="annotation-composer" style={style} role="dialog" aria-modal="false" aria-labelledby="annotation-dialog-title" onSubmit={(event) => { event.preventDefault(); submit(); }} onPointerDown={(event) => event.stopPropagation()}>
    <div className="annotation-panel-header"><h2 id="annotation-dialog-title">Comment</h2><button type="button" className="icon-button compact-close" aria-label="Close dialog" onClick={onClose}><X size={14} /></button></div>
    {publicView && <input className="annotation-name-input" value={author} maxLength="80" aria-label="Your name" placeholder="Your name" onChange={(event) => setAuthor(event.target.value)} />}
    <div className="annotation-add-composer"><textarea rows="1" autoFocus value={comment} maxLength="1000" placeholder="Add a comment" onInput={resizeTextarea} onChange={(event) => { setComment(event.target.value); setError(""); }} onKeyDown={(event) => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") { event.preventDefault(); submit(); } }} /><button className="primary-button" aria-label="Add annotation" title="Add annotation" disabled={busy || !comment.trim()}><ArrowUp size={16} /></button></div>
    {error && <p className="field-error" role="alert">{error}</p>}
  </form>;
}

function PagesPanel({ pages, activePageId, open, canManage, onToggle, onSwitch, onAdd, onRename, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const activePage = pages.find((page) => page.id === activePageId) || pages[0];
  const beginRename = (page) => { setEditingId(page.id); setName(page.name); };
  const finishRename = () => { if (editingId && name.trim()) onRename(editingId, name); setEditingId(null); };
  return <div className="pages-control" onPointerDown={(event) => event.stopPropagation()}>
    {open && <section className="pages-popover" aria-label="Canvas pages">
      <div className="pages-heading"><div><strong>Pages</strong><span>{pages.length}</span></div>{canManage && <button aria-label="Add page" onClick={onAdd}><Plus size={16} /></button>}</div>
      <div className="pages-list">
        {pages.map((page, index) => <div key={page.id} className={`page-row ${page.id === activePageId ? "active" : ""}`}>
          {editingId === page.id ? <div className="page-select editing"><span>{index + 1}</span><input autoFocus value={name} maxLength="60" aria-label="Page name" onChange={(event) => setName(event.target.value)} onBlur={finishRename} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); finishRename(); } if (event.key === "Escape") { event.preventDefault(); setEditingId(null); } }} /></div> : <button className="page-select" onClick={() => onSwitch(page.id)} onDoubleClick={() => canManage && beginRename(page)}><span>{index + 1}</span><strong>{page.name}</strong></button>}
          {canManage && editingId !== page.id && <div className="page-actions"><button aria-label={`Rename ${page.name}`} onClick={() => beginRename(page)}><Pen size={13} /></button><button aria-label={`Delete ${page.name}`} disabled={pages.length === 1} onClick={() => { if (window.confirm(`Delete “${page.name}” and everything on it?`)) onDelete(page.id); }}><Trash size={13} /></button></div>}
        </div>)}
      </div>
    </section>}
    <button className={`pages-trigger ${open ? "active" : ""}`} aria-expanded={open} aria-label={`Pages · ${activePage?.name || "Page 1"}`} title={`Pages · ${activePage?.name || "Page 1"}`} onClick={onToggle}><FileText size={20} /><span>{activePage?.name || "Page 1"}</span><CaretDown size={12} /></button>
  </div>;
}

function CanvasEdge({ edge, source, target, selected, reconnecting, panning, hiding, onSelect, onEdit, onReconnect, onBend }) {
  if (!source || !target) return null;
  const geometry = edgeGeometry(edge, source, target);
  const markerFor = (shape) => shape === "arrow" ? "url(#canvas-arrow)" : shape === "circle" ? "url(#canvas-circle)" : undefined;
  return <g className={`canvas-edge ${edge.lineStyle === "dashed" ? "dashed" : ""} ${selected ? "selected" : ""} ${reconnecting ? "reconnecting" : ""} ${hiding ? "is-vanishing" : ""}`} onPointerDown={(event) => { if (panning) return; event.stopPropagation(); onSelect(); }} onDoubleClick={(event) => { if (panning) return; event.stopPropagation(); onEdit(); }}><path className="edge-hit" d={geometry.path} /><path className="edge-line" d={geometry.path} markerStart={markerFor(edgeEndpoint(edge, "start"))} markerEnd={markerFor(edgeEndpoint(edge, "end"))} /><text x={geometry.labelX} y={geometry.labelY} textAnchor="middle">{edge.label}</text>{selected && <>
    <circle className="edge-reconnect-handle" cx={geometry.startX} cy={geometry.startY} r="8" onPointerDown={(event) => onReconnect("source", event)}><title>Drag to reconnect the start node</title></circle>
    <circle className="edge-reconnect-handle" cx={geometry.endX} cy={geometry.endY} r="8" onPointerDown={(event) => onReconnect("target", event)}><title>Drag to reconnect the destination node</title></circle>
    <circle className={`edge-bend-handle axis-${geometry.bendAxis}`} cx={geometry.bendHandleX} cy={geometry.bendHandleY} r="5" onPointerDown={(event) => { event.stopPropagation(); onBend(geometry.bendAxis, event); }}><title>Drag to move connection route</title></circle>
  </>}</g>;
}

function DrawingStroke({ drawing, selected, passive, onSelect, onContextMenu }) {
  const centerPath = drawingPath(drawing.points);
  const outlinePath = perfectDrawingPath(drawing);
  const isHighlighter = drawing.mode === "highlighter";
  return <g className={`drawing-stroke ${selected ? "selected" : ""}`} onPointerDown={(event) => { if (passive || event.button === 2) return; event.stopPropagation(); onSelect?.(event); }} onContextMenu={onContextMenu}><path className="drawing-hit" d={centerPath} /><path className="drawing-line" d={outlinePath} style={{ fill: drawing.color || "#3f4652", mixBlendMode: isHighlighter ? "multiply" : undefined, opacity: isHighlighter ? 0.45 : 1 }} /></g>;
}

function CanvasContextMenu({ menu, canGroup, canUngroup, canRotate, canArrangeByColour, onGroup, onUngroup, onRotate, onArrangeByColour, onDelete, onExport, onBack, onFront }) {
  return <div className="canvas-context-menu" role="menu" style={{ left: menu.x, top: menu.y }} onPointerDown={(event) => event.stopPropagation()}>
    {canGroup && <button role="menuitem" onClick={onGroup}><span>Group selection</span><kbd>⌘ G</kbd></button>}
    {canUngroup && <button role="menuitem" onClick={onUngroup}><span>Ungroup</span><kbd>⇧⌘ G</kbd></button>}
    {canRotate && <button role="menuitem" onClick={onRotate}><span>{menu.rotateLabel || "Rotate element"}</span><ArrowsClockwise size={15} /></button>}
    {canArrangeByColour && <button role="menuitem" onClick={onArrangeByColour}><span>Sort by colour · Masonry</span><LucideIcons.LayoutGrid size={15} /></button>}
    <div className="context-menu-label">Export selected</div>
    <div className="context-export-row">{["jpg", "svg", "png", "gif"].map((format) => <button key={format} role="menuitem" onClick={() => onExport(format)}>{format.toUpperCase()}</button>)}</div>
    <button role="menuitem" onClick={onFront}><span>Bring to front</span><kbd>⌘ ]</kbd></button>
    <button role="menuitem" onClick={onBack}><span>Send to back</span><kbd>⌘ [</kbd></button>
    <button className="danger" role="menuitem" onClick={onDelete}><span>Delete</span><kbd>⌫</kbd></button>
  </div>;
}

function IconBrowser({ onSelect, onClose }) {
  const [query, setQuery] = useState("");
  const icons = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? HERO_ICON_ENTRIES.filter(([name]) => name.toLowerCase().includes(needle)) : HERO_ICON_ENTRIES;
  }, [query]);
  return <aside className="icon-browser" aria-label="Icon browser">
    <div className="icon-browser-head"><div><strong>Icons</strong><small>{icons.length} icons</small></div><button aria-label="Close icon browser" onClick={onClose}><X size={16} /></button></div>
    <label className="icon-browser-search"><MagnifyingGlassIcon width="16" /><input autoFocus value={query} placeholder="Search icons" onChange={(event) => setQuery(event.target.value)} /></label>
    <div className={`icon-grid ${query.trim() ? "is-filtered" : ""}`} onWheel={(event) => event.stopPropagation()}>{icons.map(([name, HeroIcon]) => <button key={name} title={name.replace(/Icon$/, "").replace(/([a-z])([A-Z])/g, "$1 $2")} aria-label={`Add ${name}`} onClick={() => onSelect(name)}><HeroIcon width="21" /></button>)}</div>
    {!icons.length && <p className="icon-empty">No icons match “{query}”.</p>}
  </aside>;
}

function HeroIconReplacementPicker({ currentIcon, onSelect }) {
  const [query, setQuery] = useState("");
  const icons = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? HERO_ICON_ENTRIES.filter(([name]) => name.toLowerCase().includes(needle)) : HERO_ICON_ENTRIES;
  }, [query]);
  return <div className="icon-replacement-picker">
    <label className="icon-browser-search"><MagnifyingGlassIcon width="16" /><input autoFocus value={query} placeholder="Search icons" onChange={(event) => setQuery(event.target.value)} /></label>
    <div className="replacement-icon-grid" onWheel={(event) => event.stopPropagation()}>{icons.map(([name, HeroIcon]) => <button key={name} className={name === currentIcon ? "selected" : ""} title={name.replace(/Icon$/, "").replace(/([a-z])([A-Z])/g, "$1 $2")} aria-label={`Replace with ${name}`} onClick={() => onSelect(name)}><HeroIcon width="20" /></button>)}</div>
    {!icons.length && <p className="icon-empty">No icons match “{query}”.</p>}
  </div>;
}

function SelectionFrame({ bounds, zoom, count, resizable = false, rotatable = false, lineEndpoints = false, lineControls = null, horizontalHandles = false, rotation = 0, resizeLabel = "element", rotateLabel = "element", onResizeStart, onRotateStart, onLineEndpointStart, onLineCurveStart }) {
  const stroke = 2 / zoom;
  const handle = 10 / zoom;
  const lineHandle = 12 / zoom;
  const lineHitTarget = 36 / zoom;
  const handles = ["top-left", "top-right", "bottom-left", "bottom-right"];
  return <div className={`selection-frame ${resizable ? "resizable" : ""} ${rotatable ? "rotatable" : ""} ${lineEndpoints ? "line-selection" : ""}`} aria-hidden={!resizable && !rotatable && !lineEndpoints} style={{ left: bounds.x, top: bounds.y, width: bounds.width, height: bounds.height, borderWidth: lineEndpoints ? 0 : stroke, transform: rotation ? `rotate(${rotation}deg)` : undefined, "--selection-handle": `${handle}px`, "--selection-offset": `${-handle / 2 - stroke / 2}px`, "--line-handle": `${lineHandle}px`, "--line-offset": `${-lineHandle / 2 - stroke / 2}px`, "--line-hit-target": `${lineHitTarget}px` }}>
    {!lineEndpoints && handles.map((corner) => resizable || rotatable ? <button key={corner} type="button" className={`selection-handle ${corner}`} title={rotatable ? `Drag to rotate ${rotateLabel}` : undefined} aria-label={rotatable ? `Rotate ${rotateLabel} from ${corner.replace("-", " ")} corner` : `Resize ${resizeLabel} from ${corner.replace("-", " ")} corner`} onPointerDown={(event) => rotatable ? onRotateStart?.(corner, event) : onResizeStart?.(corner, event)} /> : <i key={corner} className={`selection-handle ${corner}`} />)}
    {lineEndpoints && ["left", "right"].map((side) => {
      const point = lineControls?.[side === "left" ? "start" : "end"];
      return <button key={side} type="button" className={`selection-handle line-endpoint ${side}`} style={point ? { left: point.x, right: "auto", top: point.y, transform: "translate(-50%, -50%)" } : undefined} title={`Drag to resize and rotate line from the ${side} endpoint`} aria-label={`Resize and rotate line from the ${side} endpoint`} onPointerDown={(event) => onLineEndpointStart?.(side, event)} />;
    })}
    {lineEndpoints && <button type="button" className="selection-handle line-curve-handle" style={lineControls?.curve ? { left: lineControls.curve.x, top: lineControls.curve.y } : undefined} title="Drag to bend or straighten the line" aria-label="Bend or straighten line" onPointerDown={onLineCurveStart} />}
    {horizontalHandles && ["middle-left", "middle-right"].map((position) => <button key={position} type="button" className={`selection-handle ${position}`} aria-label={`Resize ${resizeLabel} width from ${position.replace("-", " ")}`} onPointerDown={(event) => onResizeStart?.(position, event)} />)}
    {count > 1 && <span className="selection-count" style={{ fontSize: `${10 / zoom}px`, height: `${22 / zoom}px`, padding: `0 ${7 / zoom}px`, top: `${-30 / zoom}px` }}>{count} selected</span>}
  </div>;
}

function SelectionMarquee({ bounds, zoom }) {
  return <div className="selection-marquee" aria-hidden="true" style={{ left: bounds.x, top: bounds.y, width: bounds.width, height: bounds.height, borderWidth: 1.5 / zoom }} />;
}

function CanvasFeedback({ feedback }) {
  const itemLabel = `${feedback.count} ${feedback.count === 1 ? "item" : "items"}`;
  const content = {
    copied: { icon: <Copy size={17} />, label: `${itemLabel} copied` },
    pasted: { icon: <Check size={17} />, label: `${itemLabel} pasted` },
    duplicated: { icon: <DocumentDuplicateIcon width="17" />, label: `${itemLabel} duplicated` },
    grouped: { icon: <Squares2X2Icon width="17" />, label: `${itemLabel} grouped` },
    ungrouped: { icon: <Squares2X2Icon width="17" />, label: `${itemLabel} ungrouped` },
    deleted: { icon: <Trash size={17} />, label: `${itemLabel} deleted` },
    aligned: { icon: <AlignLeft size={17} />, label: `${itemLabel} aligned` },
    arranged: { icon: <Squares2X2Icon width="17" />, label: `${itemLabel} arranged by colour` },
    imported: { icon: <FileText size={17} />, label: `${itemLabel} imported` },
    generated: { icon: <Sparkle size={17} />, label: `${feedback.count}-step flow created` },
    undo: { icon: <ArrowsClockwise size={17} />, label: "Change undone" },
    redo: { icon: <ArrowsClockwise size={17} />, label: "Change redone" },
  }[feedback.type];
  return <div className={`canvas-feedback-toast is-${feedback.type}`} role="status" aria-live="polite">{content.icon}<span>{content.label}</span></div>;
}

function MediaUploadStatus({ upload }) {
  return <div className={`media-upload-status ${upload.error ? "error" : ""}`} role="status" aria-live="polite">
    <span className="media-upload-spinner"><ArrowPathIcon width="18" /></span>
    <div><strong>{upload.status}</strong><small>{upload.name}</small><i><span style={{ width: `${upload.progress}%` }} /></i></div>
    <b>{upload.error ? "!" : `${upload.progress}%`}</b>
  </div>;
}

function PenToolIcon() {
  return <span className="drawing-tool-artwork" aria-hidden="true"><img className="drawing-tool-artwork-rest" src={penIcon} alt="" draggable="false" /><img className="drawing-tool-artwork-active" src={penActiveIcon} alt="" draggable="false" /></span>;
}

function HighlighterToolIcon() {
  return <span className="drawing-tool-artwork" aria-hidden="true"><img className="drawing-tool-artwork-rest" src={highlighterIcon} alt="" draggable="false" /><img className="drawing-tool-artwork-active" src={highlighterActiveIcon} alt="" draggable="false" /></span>;
}

function DrawingThicknessToolbar({ exiting, width, color, mode = "pen", selectionCount, onChange, onColorChange, onModeChange, onDelete }) {
  const colors = mode === "highlighter" ? ["#ffd84a", "#7ee787", "#7ec8e3", "#ff8fc7", "#c9a4f5"] : ["#3f4652", "#5367ef", "#e05252", "#2fa86f", "#d79524"];
  const minWidth = mode === "highlighter" ? 6 : 1.5;
  const maxWidth = mode === "highlighter" ? 24 : 7;
  return <div className={`drawing-thickness-toolbar ${exiting ? "is-exiting" : ""}`} role="toolbar" aria-label="Drawing style" onPointerDown={(event) => event.stopPropagation()}>
    <div className="drawing-mode-toggle">
      <button className={mode === "pen" ? "selected" : ""} aria-pressed={mode === "pen"} title="Pen" onClick={() => onModeChange && onModeChange("pen")}><PenToolIcon /></button>
      <button className={mode === "highlighter" ? "selected" : ""} aria-pressed={mode === "highlighter"} title="Highlighter" onClick={() => onModeChange && onModeChange("highlighter")}><HighlighterToolIcon /></button>
    </div>
    <div className="stroke-width-slider" title={`${width}px`}><input type="range" min={minWidth} max={maxWidth} step=".1" value={width} aria-label="Stroke width" onChange={(event) => onChange(Number(event.target.value))} /></div>
    <div className="drawing-color-options">{colors.map((value) => <button key={value} className={color === value ? "selected" : ""} aria-label={`Use ${value} ${mode === "highlighter" ? "highlighter" : "pen"} colour`} title={value} onClick={() => onColorChange(value)}><i style={{ background: value }} /></button>)}<CustomColorControl className="drawing-custom-color" label={`Custom ${mode === "highlighter" ? "highlighter" : "pen"} colour`} value={color} onChange={onColorChange} /></div>
    <button className="drawing-delete" disabled={!selectionCount} aria-label="Delete selected drawing" title={selectionCount ? "Delete selected drawing" : "Select a drawing to delete"} onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function NodeShapeIcon({ shape, size = 17 }) {
  if (shape === "process") return <CirclesFour size={size} />;
  if (shape === "decision") return <Check size={size} />;
  if (shape === "terminator") return <Flag size={size} />;
  if (shape === "data") return <Database size={size} />;
  return <Brain size={size} />;
}

function EndpointIcon({ shape, size = 18 }) {
  if (shape === "arrow") return <ArrowRight size={size} />;
  if (shape === "circle") return <StopCircle size={size} />;
  return <Minus size={size} />;
}

function EdgeStyleToolbar({ edge, style, openMenu, setOpenMenu, onEditLabel, onChange, onHide, onDelete }) {
  const toggleMenu = (menu) => setOpenMenu((current) => current === menu ? null : menu);
  const endpointMenu = (side) => {
    const value = edgeEndpoint(edge, side);
    return <div className="node-toolbar-item">
      <button className={`endpoint-trigger ${openMenu === side ? "active" : ""}`} aria-label={`Change ${side} endpoint. Current: ${value}`} title={`${side === "start" ? "Start" : "End"} point: ${value}`} aria-expanded={openMenu === side} onClick={() => toggleMenu(side)}><EndpointIcon shape={value} /><CaretDown size={11} /></button>
      {openMenu === side && <div className="node-toolbar-popover endpoint-popover"><strong>{side} point</strong><div className="endpoint-toolbar-options">{["none", "arrow", "circle"].map((shape) => <button key={shape} className={value === shape ? "selected" : ""} aria-label={`${shape} ${side} point`} title={shape} onClick={() => { onChange({ [side === "start" ? "startShape" : "endShape"]: shape, endpointStyle: null }); setOpenMenu(null); }}><EndpointIcon shape={shape} /></button>)}</div></div>}
    </div>;
  };
  return <div className="node-style-toolbar edge-style-toolbar" role="toolbar" aria-label="Selected connection styling" style={style} onPointerDown={(event) => event.stopPropagation()}>
    <button className="edge-label-button" aria-label="Edit connection label" title="Edit label" onClick={onEditLabel}><Pen size={17} /><span>{edge.label || "Add label"}</span></button>
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item">
      <button className={openMenu === "line" ? "active" : ""} aria-label="Change line style" aria-expanded={openMenu === "line"} onClick={() => toggleMenu("line")}><i className={`line-preview ${edge.lineStyle === "dashed" ? "dashed" : "solid"}`} /><CaretDown size={11} /></button>
      {openMenu === "line" && <div className="node-toolbar-popover line-style-popover"><strong>Line</strong><div className="line-toolbar-options"><button className={(edge.lineStyle || "solid") === "solid" ? "selected" : ""} onClick={() => { onChange({ lineStyle: "solid" }); setOpenMenu(null); }}><i className="line-preview solid" />Solid</button><button className={edge.lineStyle === "dashed" ? "selected" : ""} onClick={() => { onChange({ lineStyle: "dashed" }); setOpenMenu(null); }}><i className="line-preview dashed" />Dashed</button></div></div>}
    </div>
    <span className="node-toolbar-divider" />
    {endpointMenu("start")}
    <span className="node-toolbar-divider" />
    {endpointMenu("end")}
    <span className="node-toolbar-divider" />
    <button aria-label="Hide connection" title="Hide connection" onClick={onHide}><EyeSlash size={17} /></button>
    <button className="toolbar-delete" aria-label="Delete connection" title="Delete connection" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function EdgeLabelEditor({ edge, style, onSave, onCancel }) {
  const [label, setLabel] = useState(edge.label || "");
  const save = () => onSave(label.trim());
  return <form className="edge-label-editor" style={style} onSubmit={(event) => { event.preventDefault(); save(); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) save(); }} onPointerDown={(event) => event.stopPropagation()}>
    <input autoFocus aria-label="Connection label" value={label} placeholder="Add label" onChange={(event) => setLabel(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); onCancel(); } }} />
  </form>;
}

function TextStyleToolbar({ node, style, openMenu, setOpenMenu, onChange, onDelete }) {
  const tone = toneForNode(node);
  const backgrounds = [["#ffffff", "White"], ["#111318", "Black"], ["#fff3c4", "Yellow"], ["#eafafb", "Aqua"], ["#eef1ff", "Blue"], ["#f3efff", "Violet"]];
  return <div className="node-style-toolbar text-style-toolbar" style={style} role="toolbar" aria-label="Text formatting" onPointerDown={(event) => event.stopPropagation()}>
    <div className="node-toolbar-item"><button aria-label="Change text colour" className={openMenu === "text-colour" ? "active" : ""} onClick={() => setOpenMenu(openMenu === "text-colour" ? null : "text-colour")}><span className="toolbar-colour-dot" style={{ background: tone.accent }} /><CaretDown size={11} /></button>{openMenu === "text-colour" && <div className="node-toolbar-popover colour-popover"><ColorControl node={node} tone={tone} onChange={onChange} /></div>}</div>
    <span className="node-toolbar-divider" />
    {[["left", TextBlock], ["center", TextAlignCenter], ["right", TextAlignRight]].map(([alignment, AlignmentIcon]) => <button key={alignment} className={(node.textAlign || "left") === alignment ? "active" : ""} aria-label={`Align text ${alignment}`} title={`${alignment[0].toUpperCase()}${alignment.slice(1)} align`} onClick={() => onChange({ textAlign: alignment })}><AlignmentIcon size={17} /></button>)}
    <span className="node-toolbar-divider" />
    {[16, 24, 36].map((size) => <button key={size} className={(node.fontSize || 24) === size ? "active" : ""} aria-label={`${size === 16 ? "Small" : size === 24 ? "Medium" : "Large"} text`} onClick={() => onChange({ fontSize: size })}>{size === 16 ? "S" : size === 24 ? "M" : "L"}</button>)}
    <span className="node-toolbar-divider" />
    <button aria-label="Auto width" title="Fit width to text" onClick={() => onChange({ width: null })}>Auto W</button>
    <button aria-label="Auto height" title="Fit height to wrapped text" onClick={() => onChange({ height: null })}>Auto H</button>
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item"><button aria-label="Change text background" className={openMenu === "text-background" ? "active" : ""} onClick={() => setOpenMenu(openMenu === "text-background" ? null : "text-background")}><Palette size={17} /><CaretDown size={11} /></button>{openMenu === "text-background" && <div className="node-toolbar-popover colour-popover text-background-popover"><strong>Background</strong><div className="background-options"><button className={!node.textBackground ? "selected transparent-swatch" : "transparent-swatch"} aria-label="Transparent background" onClick={() => { onChange({ textBackground: null }); setOpenMenu(null); }} />{backgrounds.map(([value, label]) => <button key={value} className={node.textBackground?.toLowerCase() === value ? "selected" : ""} style={{ background: value }} aria-label={`${label} background`} title={label} onClick={() => { onChange({ textBackground: value }); setOpenMenu(null); }} />)}<CustomColorControl className="custom-background" label="Custom text background" value={node.textBackground || "#ffffff"} onChange={(textBackground) => onChange({ textBackground })} /></div></div>}</div>
    <span className="node-toolbar-divider" />
    <button className="toolbar-delete" aria-label="Delete text" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function CodeStyleToolbar({ style, onEdit, onDelete }) {
  return <div className="node-style-toolbar code-style-toolbar" style={style} role="toolbar" aria-label="Code block actions" onPointerDown={(event) => event.stopPropagation()}>
    <button aria-label="Edit code block" onClick={onEdit}><Code size={17} /><span>Edit code</span></button>
    <span className="node-toolbar-divider" />
    <button className="toolbar-delete" aria-label="Delete code block" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function ImageStyleToolbar({ node, style, popoverPlacement, openMenu, setOpenMenu, onChange, onDelete }) {
  const toggle = (menu) => setOpenMenu((current) => current === menu ? null : menu);
  return <div className={`node-style-toolbar image-style-toolbar popovers-${popoverPlacement}`} style={style} role="toolbar" aria-label="Image formatting" onPointerDown={(event) => event.stopPropagation()}>
    <div className="node-toolbar-item"><button className={openMenu === "crop" ? "active" : ""} aria-label="Crop image" onClick={() => toggle("crop")}><Viewfinder size={18} /><span>Crop</span></button>{openMenu === "crop" && <div className="node-toolbar-popover crop-popover"><strong>Crop image</strong><div className="crop-aspects">{[["original", "Original"], ["square", "1:1"], ["4:3", "4:3"], ["16:9", "16:9"]].map(([value, label]) => <button key={value} className={(node.cropAspect || "original") === value ? "selected" : ""} onClick={() => onChange({ cropAspect: value })}>{label}</button>)}</div><label>Zoom <span>{Math.round((node.cropZoom || 1) * 100)}%</span><input type="range" min="1" max="3" step=".05" value={node.cropZoom || 1} style={rangeFillStyle(node.cropZoom || 1, 1, 3)} onChange={(event) => onChange({ cropZoom: Number(event.target.value) })} /></label><button className="crop-reset" onClick={() => onChange({ cropAspect: "original", cropZoom: 1 })}>Reset crop</button></div>}</div>
    <span className="node-toolbar-divider" />
    <button className="toolbar-delete" aria-label="Delete image" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function IconStyleToolbar({ node, style, openMenu, setOpenMenu, onChange, onDelete }) {
  const tone = toneForNode(node);
  const CurrentIcon = LucideIcons[node.iconName] || HeroOutlineIcons[node.iconName] || CubeIcon;
  const toggle = (menu) => setOpenMenu((current) => current === menu ? null : menu);
  return <div className="node-style-toolbar icon-style-toolbar" style={style} role="toolbar" aria-label="Icon formatting" onPointerDown={(event) => event.stopPropagation()}>
    <div className="node-toolbar-item"><button className={openMenu === "icon-colour" ? "active" : ""} aria-label="Icon colour" onClick={() => toggle("icon-colour")}><span className="toolbar-colour-dot" style={{ background: tone.accent }} /><CaretDown size={11} /></button>{openMenu === "icon-colour" && <div className="node-toolbar-popover colour-popover"><ColorControl node={node} tone={tone} onChange={onChange} /></div>}</div>
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item"><button className={openMenu === "icon-replace" ? "active" : ""} aria-label="Replace icon" onClick={() => toggle("icon-replace")}><CurrentIcon width="17" /><CaretDown size={11} /></button>{openMenu === "icon-replace" && <div className="node-toolbar-popover icon-replace-popover"><HeroIconReplacementPicker currentIcon={node.iconName} onSelect={(iconName) => { onChange({ iconName }); setOpenMenu(null); }} /></div>}</div>
    <span className="node-toolbar-divider" />
    <button className="toolbar-delete" aria-label="Delete icon" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function LineStyleToolbar({ node, style, openMenu, setOpenMenu, onChange, onDelete }) {
  const toggle = (menu) => setOpenMenu((current) => current === menu ? null : menu);
  const endpointMenu = (side) => {
    const value = lineEndpointShape(node, side);
    const property = side === "start" ? "startShape" : "endShape";
    return <div className="node-toolbar-item">
      <button className={openMenu === `line-${side}` ? "active" : ""} aria-label={`Change line ${side} point. Current: ${value}`} title={`${side === "start" ? "Start" : "End"} point: ${value}`} aria-expanded={openMenu === `line-${side}`} onClick={() => toggle(`line-${side}`)}><EndpointIcon shape={value} /><CaretDown size={11} /></button>
      {openMenu === `line-${side}` && <div className="node-toolbar-popover endpoint-popover"><strong>{side} point</strong><div className="endpoint-toolbar-options">{["none", "arrow", "circle"].map((shape) => <button key={shape} className={value === shape ? "selected" : ""} aria-label={`${shape} ${side} point`} title={shape} onClick={() => { onChange({ [property]: shape }); setOpenMenu(null); }}><EndpointIcon shape={shape} /></button>)}</div></div>}
    </div>;
  };
  return <div className="node-style-toolbar basic-shape-toolbar line-shape-toolbar" style={style} role="toolbar" aria-label="Line formatting" onPointerDown={(event) => event.stopPropagation()}>
    {endpointMenu("start")}
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item"><button className={openMenu === "line-colour" ? "active" : ""} aria-label="Line stroke colour" aria-expanded={openMenu === "line-colour"} onClick={() => toggle("line-colour")}><span className="toolbar-colour-dot" style={{ background: lineStrokeColor(node) }} /><span>Stroke</span><CaretDown size={11} /></button>{openMenu === "line-colour" && <div className="node-toolbar-popover colour-popover"><ShapeColorControl label="Stroke" value={lineStrokeColor(node)} onChange={(outlineColor) => onChange({ outlineColor, customColor: null })} /></div>}</div>
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item"><button className={openMenu === "line-thickness" ? "active" : ""} aria-label={`Line thickness ${node.strokeWidth || 3} pixels`} aria-expanded={openMenu === "line-thickness"} onClick={() => toggle("line-thickness")}><LucideIcons.Weight size={16} /><span>{node.strokeWidth || 3}px</span><CaretDown size={11} /></button>{openMenu === "line-thickness" && <div className="node-toolbar-popover line-thickness-popover"><strong>Thickness</strong><div className="inspector-field"><input className="size-range" type="range" min="1" max="24" step="1" value={node.strokeWidth || 3} style={rangeFillStyle(node.strokeWidth || 3, 1, 24)} onChange={(event) => onChange({ strokeWidth: Number(event.target.value) })} /><small>{node.strokeWidth || 3}px</small></div></div>}</div>
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item"><button className={openMenu === "line-style" ? "active" : ""} aria-label="Line style" onClick={() => toggle("line-style")}><i className={`line-preview ${node.lineStyle === "dashed" ? "dashed" : "solid"}`} /><CaretDown size={11} /></button>{openMenu === "line-style" && <div className="node-toolbar-popover line-style-popover"><strong>Line</strong><div className="line-toolbar-options"><button className={(node.lineStyle || "solid") === "solid" ? "selected" : ""} onClick={() => { onChange({ lineStyle: "solid" }); setOpenMenu(null); }}><i className="line-preview solid" />Solid</button><button className={node.lineStyle === "dashed" ? "selected" : ""} onClick={() => { onChange({ lineStyle: "dashed" }); setOpenMenu(null); }}><i className="line-preview dashed" />Dashed</button></div></div>}</div>
    <span className="node-toolbar-divider" />
    {endpointMenu("end")}
    <span className="node-toolbar-divider" />
    <button className="toolbar-delete" aria-label="Delete line" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function BasicShapeToolbar({ node, style, openMenu, setOpenMenu, onEdit, onChange, onDelete }) {
  const toggle = (menu) => setOpenMenu((current) => current === menu ? null : menu);
  const fillIsTransparent = String(node.fillColor || "").toLowerCase() === "transparent";
  const outlineIsTransparent = String(node.outlineColor || "").toLowerCase() === "transparent";
  return <div className="node-style-toolbar basic-shape-toolbar" style={style} role="toolbar" aria-label="Basic shape formatting" onPointerDown={(event) => event.stopPropagation()}>
    <div className="node-toolbar-item"><button className={openMenu === "shape-fill" ? "active" : ""} aria-label="Shape fill colour" aria-expanded={openMenu === "shape-fill"} onClick={() => toggle("shape-fill")}><span className={`toolbar-colour-dot ${fillIsTransparent ? "is-transparent" : ""}`} style={{ background: fillIsTransparent ? undefined : node.fillColor || "#eef1ff" }} /><span>Fill</span><CaretDown size={11} /></button>{openMenu === "shape-fill" && <div className="node-toolbar-popover colour-popover"><ShapeColorControl label="Fill" value={node.fillColor || "#eef1ff"} onChange={(fillColor) => onChange({ fillColor })} /></div>}</div>
    <div className="node-toolbar-item"><button className={openMenu === "shape-outline" ? "active" : ""} aria-label="Shape outline colour" aria-expanded={openMenu === "shape-outline"} onClick={() => toggle("shape-outline")}><span className={`toolbar-outline-dot ${outlineIsTransparent ? "is-transparent" : ""}`} style={{ borderColor: outlineIsTransparent ? undefined : node.outlineColor || "#5367ef" }} /><span>Outline</span><CaretDown size={11} /></button>{openMenu === "shape-outline" && <div className="node-toolbar-popover colour-popover"><ShapeColorControl label="Outline" value={node.outlineColor || "#5367ef"} onChange={(outlineColor) => onChange({ outlineColor })} /></div>}</div>
    <span className="node-toolbar-divider" />
    <button aria-label="Edit shape text" title="Edit text" onClick={onEdit}><TextBlock size={17} /><span>Text</span></button>
    <span className="node-toolbar-divider" />
    <button className="toolbar-delete" aria-label="Delete shape" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function ShapeColorControl({ label, value, onChange }) {
  const presets = [...Object.values(palette).map((tone) => tone.accent), "#ffffff", "#111318"];
  const normalized = String(value || "").toLowerCase();
  const isPreset = presets.some((color) => color.toLowerCase() === normalized);
  const isTransparent = normalized === "transparent";
  const customValue = !isTransparent && /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#ffffff";
  return <div className="inspector-field"><span>{label}</span><div className="color-options"><button className={`transparent-swatch ${isTransparent ? "selected" : ""}`} aria-label={`Use transparent shape ${label.toLowerCase()}`} title="Transparent" onClick={() => onChange("transparent")} />{presets.map((color) => <button key={color} className={color.toLowerCase() === normalized ? "selected" : ""} aria-label={`Use ${color} for shape ${label.toLowerCase()}`} style={{ background: color }} onClick={() => onChange(color)} />)}<CustomColorControl className={!isPreset && !isTransparent ? "selected" : ""} label={`Custom shape ${label.toLowerCase()} colour`} value={customValue} onChange={onChange} /></div></div>;
}

function CustomColorControl({ className = "", label = "Custom colour", value, onChange }) {
  const triggerRef = useRef(null);
  const pickerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ left: 12, top: 12 });
  const placePicker = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(220, window.innerWidth - 24);
    const height = Math.min(350, window.innerHeight - 24);
    const left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.right - width));
    const below = rect.bottom + 8;
    const top = below + height <= window.innerHeight - 12 ? below : Math.max(12, rect.top - height - 8);
    setPosition({ left, top });
  };
  useEffect(() => {
    if (!open) return undefined;
    placePicker();
    const focusWheel = window.requestAnimationFrame(() => pickerRef.current?.querySelector(".colour-wheel")?.focus());
    const closeOutside = (event) => {
      if (pickerRef.current?.contains(event.target) || triggerRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
    };
    window.document.addEventListener("pointerdown", closeOutside, true);
    window.addEventListener("keydown", closeOnEscape, true);
    window.addEventListener("resize", placePicker);
    window.addEventListener("scroll", placePicker, true);
    return () => {
      window.cancelAnimationFrame(focusWheel);
      window.document.removeEventListener("pointerdown", closeOutside, true);
      window.removeEventListener("keydown", closeOnEscape, true);
      window.removeEventListener("resize", placePicker);
      window.removeEventListener("scroll", placePicker, true);
    };
  }, [open]);
  const isDrawingControl = className.includes("drawing-custom-color");
  return <>
    <button ref={triggerRef} type="button" className={`custom-color-picker-trigger ${isDrawingControl ? "" : "custom-color"} ${className}`} title={label} aria-label={label} aria-haspopup="dialog" aria-expanded={open} style={{ "--custom-color": value, "--pen-color": value }} onClick={() => { if (!open) placePicker(); setOpen((current) => !current); }}><Palette size={15} /></button>
    {open && createPortal(<ColorWheelPopover ref={pickerRef} value={value} onChange={onChange} onClose={() => { setOpen(false); triggerRef.current?.focus(); }} style={{ left: position.left, top: position.top }} />, window.document.body)}
  </>;
}

const ColorWheelPopover = forwardRef(function ColorWheelPopover({ value, onChange, onClose, style }, ref) {
  const color = /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#ffffff";
  const hsv = hexToHsv(color);
  const [hexDraft, setHexDraft] = useState(color.toUpperCase());
  useEffect(() => setHexDraft(color.toUpperCase()), [color]);
  const wheelRef = useRef(null);
  const updateFromWheel = (event) => {
    const bounds = wheelRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const dx = event.clientX - (bounds.left + bounds.width / 2);
    const dy = event.clientY - (bounds.top + bounds.height / 2);
    const radius = Math.min(bounds.width, bounds.height) / 2;
    const distance = Math.min(radius, Math.hypot(dx, dy));
    const hue = (Math.atan2(dy, dx) * 180 / Math.PI + 450) % 360;
    onChange(hsvToHex(hue, distance / radius, hsv.value));
  };
  const adjustWheel = (event) => {
    const amount = event.shiftKey ? 10 : 2;
    let hue = hsv.hue;
    let saturation = hsv.saturation;
    if (event.key === "ArrowLeft") hue = (hue - amount + 360) % 360;
    else if (event.key === "ArrowRight") hue = (hue + amount) % 360;
    else if (event.key === "ArrowUp") saturation = Math.min(1, saturation + amount / 100);
    else if (event.key === "ArrowDown") saturation = Math.max(0, saturation - amount / 100);
    else return;
    event.preventDefault();
    onChange(hsvToHex(hue, saturation, hsv.value));
  };
  const markerAngle = (hsv.hue - 90) * Math.PI / 180;
  const markerOffset = 50 * hsv.saturation;
  const wheelStyle = { left: `${50 + Math.cos(markerAngle) * markerOffset}%`, top: `${50 + Math.sin(markerAngle) * markerOffset}%` };
  const hueColor = hsvToHex(hsv.hue, 1, 1);
  const acceptHex = (draft) => {
    setHexDraft(draft);
    const normalized = draft.startsWith("#") ? draft : `#${draft}`;
    if (/^#[0-9a-f]{6}$/i.test(normalized)) onChange(normalized.toLowerCase());
  };
  return <div ref={ref} className="colour-wheel-popover" role="dialog" aria-label="Colour Picker" style={style} onPointerDown={(event) => event.stopPropagation()}>
    <strong className="colour-wheel-title">Colour Picker</strong>
    <div ref={wheelRef} className="colour-wheel" role="group" aria-label="Hue and saturation wheel. Use arrow keys to adjust." tabIndex="0" onKeyDown={adjustWheel} onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); event.preventDefault(); updateFromWheel(event); }} onPointerMove={(event) => { if (event.buttons) updateFromWheel(event); }}>
      <span className="colour-wheel-marker" style={{ ...wheelStyle, background: color }} />
    </div>
    <label className="colour-brightness" aria-label="Brightness"><input type="range" min="0" max="100" value={Math.round(hsv.value * 100)} style={{ background: `linear-gradient(90deg, #000 0%, ${hueColor} 100%)` }} onChange={(event) => onChange(hsvToHex(hsv.hue, hsv.saturation, Number(event.target.value) / 100))} /></label>
    <div className="colour-hex-row"><span className="colour-preview-swatch" style={{ background: color }} aria-hidden="true" /><input className="colour-hex-input" type="text" value={hexDraft} aria-label="Hex colour" spellCheck="false" maxLength="7" onChange={(event) => acceptHex(event.target.value)} onBlur={() => { if (!/^#[0-9a-f]{6}$/i.test(hexDraft.startsWith("#") ? hexDraft : `#${hexDraft}`)) setHexDraft(color.toUpperCase()); }} /></div>
    <button type="button" className="colour-picker-done secondary-button" onClick={onClose}>Done</button>
  </div>;
});

function IconPicker({ node, onSelect }) {
  const [query, setQuery] = useState("");
  const normalizedIcon = node.icon === "lightbulb" ? "brain" : node.icon;
  const suggestedIcon = recommendedIconFor(`${node.label || ""} ${node.subtitle || ""}`);
  const suggestedChoice = iconChoices.find((choice) => choice.id === suggestedIcon);
  const visibleIcons = iconChoices.filter((choice) => `${choice.label} ${choice.id}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <button type="button" className={`icon-suggestion ${normalizedIcon === suggestedIcon ? "selected" : ""}`} onClick={() => onSelect(suggestedIcon)}><IconForNode name={suggestedIcon} size={17} /><span><small>Suggested for this node</small><strong>{suggestedChoice?.label}</strong></span></button>
    <input className="icon-search" type="search" value={query} placeholder="Search icons" aria-label="Search icons" onChange={(event) => setQuery(event.target.value)} />
    <div className="icon-options">{node.shape && <button className={!node.icon ? "selected" : ""} aria-label="Use no icon" title="None" onClick={() => onSelect(null)}><Minus size={18} /></button>}{visibleIcons.map((choice) => <button key={choice.id} className={normalizedIcon === choice.id ? "selected" : ""} aria-label={choice.label} title={choice.label} onClick={() => onSelect(choice.id)}><IconForNode name={choice.id} size={18} /></button>)}</div>
    {!visibleIcons.length && <p className="icon-empty">No matching icons</p>}
  </>;
}

function NodeStyleToolbar({ node, style, openMenu, setOpenMenu, connectionCount, hiddenConnectionCount, onHideConnections, onShowConnections, onChange, onDelete }) {
  const tone = toneForNode(node);
  const shapeLabel = { process: "Process", decision: "Decision", terminator: "Start / End", data: "Input / Output" }[node.shape] || "Card";
  const toggleMenu = (menu) => setOpenMenu((current) => current === menu ? null : menu);
  return <div className="node-style-toolbar" role="toolbar" aria-label="Selected node styling" style={style} onPointerDown={(event) => event.stopPropagation()}>
    <div className="node-toolbar-item">
      <button className={openMenu === "colour" ? "active" : ""} aria-label="Change node colour" aria-expanded={openMenu === "colour"} onClick={() => toggleMenu("colour")}><i className="toolbar-colour-dot" style={{ background: tone.accent }} /><CaretDown size={11} /></button>
      {openMenu === "colour" && <div className="node-toolbar-popover colour-popover"><div className="color-options">{Object.keys(palette).map((color) => <button key={color} aria-label={`Use ${color}`} className={!node.customColor && node.color === color ? "selected" : ""} style={{ background: palette[color].accent }} onClick={() => { onChange({ color, customColor: null }); setOpenMenu(null); }} />)}<CustomColorControl className={node.customColor ? "selected" : ""} label="Custom node colour" value={node.customColor || tone.accent} onChange={(customColor) => onChange({ color: "custom", customColor })} /></div></div>}
    </div>
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item">
      <button className={`toolbar-labelled ${openMenu === "shape" ? "active" : ""}`} aria-label="Change node shape" aria-expanded={openMenu === "shape"} onClick={() => toggleMenu("shape")}><NodeShapeIcon shape={node.shape} /><span>{shapeLabel}</span><CaretDown size={11} /></button>
      {openMenu === "shape" && <div className="node-toolbar-popover shape-popover"><strong>Shape</strong><div className="shape-options">{[[null, "Card"], ["process", "Process"], ["decision", "Decision"], ["terminator", "Start / End"], ["data", "Input / Output"]].map(([shape, label]) => <button key={label} className={(node.shape || null) === shape ? "selected" : ""} onClick={() => { onChange({ shape }); setOpenMenu(null); }}><NodeShapeIcon shape={shape} size={16} /><span>{label}</span></button>)}</div></div>}
    </div>
    <span className="node-toolbar-divider" />
    <div className="node-toolbar-item">
      <button className={openMenu === "icon" ? "active" : ""} aria-label="Change node icon" aria-expanded={openMenu === "icon"} onClick={() => toggleMenu("icon")}>{node.icon ? <IconForNode name={node.icon} size={18} /> : <Minus size={18} />}<CaretDown size={11} /></button>
      {openMenu === "icon" && <div className="node-toolbar-popover icon-popover"><strong>Icon</strong><IconPicker node={node} onSelect={(icon) => { onChange({ icon }); setOpenMenu(null); }} /></div>}
    </div>
    {connectionCount > 0 && <><span className="node-toolbar-divider" /><div className="node-toolbar-item">
      <button className={openMenu === "connections" ? "active" : ""} aria-label={`${connectionCount} node connections`} aria-expanded={openMenu === "connections"} onClick={() => toggleMenu("connections")}><LinkNodes size={18} /><span className="toolbar-count">{connectionCount}</span></button>
      {openMenu === "connections" && <div className="node-toolbar-popover connections-popover"><div className="popover-heading"><strong>Connections</strong><span>{connectionCount}</span></div><p>{connectionCount - hiddenConnectionCount} visible · {hiddenConnectionCount} hidden</p><div className="popover-actions"><button disabled={connectionCount - hiddenConnectionCount === 0} onClick={onHideConnections}>Hide all</button><button disabled={hiddenConnectionCount === 0} onClick={onShowConnections}>Show all</button></div></div>}
    </div><button className="toolbar-visibility" disabled={connectionCount - hiddenConnectionCount === 0} aria-label="Hide connected nodes and descendant branches" title="Hide connected branch" onClick={onHideConnections}><EyeSlash size={17} /></button></>}
    <span className="node-toolbar-divider" />
    <button className="toolbar-delete" aria-label="Delete selected node" title="Delete node" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function NodeInspector({ node, onChange, connectionCount, hiddenConnectionCount, onHideConnections, onShowConnections }) {
  if (!node) return null;
  const tone = toneForNode(node);
  const connectionControls = <NodeConnectionsControl count={connectionCount} hiddenCount={hiddenConnectionCount} onHide={onHideConnections} onShow={onShowConnections} />;
  if (node.type === "image") return <aside className="inspector">
    <div className="inspector-heading"><div><p className="eyebrow">Selected image</p><h2>Screenshot</h2></div><span className="inspector-node-icon" style={{ "--node-accent": "#5367ef", "--node-soft": "#edf0ff" }}><Photo size={20} /></span></div>
    <label>Alternative text<input value={node.label || ""} onChange={(event) => onChange({ label: event.target.value })} placeholder="Describe this image" /></label>
    <div className="inspector-field"><span>Width</span><input className="size-range" type="range" min="180" max="640" step="10" value={node.width || 280} style={rangeFillStyle(node.width || 280, 180, 640)} onChange={(event) => onChange({ width: Number(event.target.value), height: null })} /><small>{node.width || 280}px</small></div>
    {connectionControls}
    <p className="inspector-help">Paste an image from your clipboard or drag another image onto the canvas at any time.</p>
  </aside>;
  if (node.type === "text") return <aside className="inspector">
    <div className="inspector-heading"><div><p className="eyebrow">Selected text</p><h2>Text</h2></div><span className="inspector-node-icon" style={{ "--node-accent": tone.accent, "--node-soft": tone.soft }}><TextBlock size={20} /></span></div>
    <label>Content<textarea value={node.label || ""} onChange={(event) => onChange({ label: event.target.value })} /></label>
    <div className="inspector-field"><span>Size</span><div className="choice-segments"><button className={(node.fontSize || 24) === 16 ? "selected" : ""} onClick={() => onChange({ fontSize: 16 })}>Small</button><button className={(node.fontSize || 24) === 24 ? "selected" : ""} onClick={() => onChange({ fontSize: 24 })}>Medium</button><button className={(node.fontSize || 24) === 36 ? "selected" : ""} onClick={() => onChange({ fontSize: 36 })}>Large</button></div></div>
    <ColorControl node={node} tone={tone} onChange={onChange} />
    {connectionControls}
    <p className="inspector-help">Text blocks expand automatically and can be moved anywhere on the canvas.</p>
  </aside>;
  return <aside className="inspector">
    <div className="inspector-heading"><div><p className="eyebrow">Selected node</p><h2>Appearance</h2></div><span className="inspector-node-icon" style={{ "--node-accent": tone.accent, "--node-soft": tone.soft }}><IconForNode name={node.icon} size={20} /></span></div>
    <label>Title<input value={node.label} onChange={(e) => onChange({ label: e.target.value })} /></label>
    <label>Description<input value={node.subtitle} onChange={(e) => onChange({ subtitle: e.target.value })} /></label>
    <div className="inspector-field"><span>Shape</span><div className="shape-options"><button className={!node.shape ? "selected" : ""} onClick={() => onChange({ shape: null })}>Card</button><button className={node.shape === "process" ? "selected" : ""} onClick={() => onChange({ shape: "process" })}>Process</button><button className={node.shape === "decision" ? "selected" : ""} onClick={() => onChange({ shape: "decision" })}>Decision</button><button className={node.shape === "terminator" ? "selected" : ""} onClick={() => onChange({ shape: "terminator" })}>Start / End</button><button className={node.shape === "data" ? "selected" : ""} onClick={() => onChange({ shape: "data" })}>Input / Output</button></div></div>
    <ColorControl node={node} tone={tone} onChange={onChange} />
    <div className="inspector-field"><span>Icon</span><div className="icon-options">{iconChoices.map((choice) => <button key={choice.id} className={(node.icon === "lightbulb" ? "brain" : node.icon) === choice.id ? "selected" : ""} aria-label={choice.label} title={choice.label} onClick={() => onChange({ icon: choice.id })}><IconForNode name={choice.id} size={18} /></button>)}</div></div>
    {connectionControls}
    <p className="inspector-help">Double-click a node for quick editing. Use the link tool to connect it to another node.</p>
  </aside>;
}

function NodeConnectionsControl({ count, hiddenCount, onHide, onShow }) {
  if (count < 2) return null;
  const visibleCount = count - hiddenCount;
  return <div className="node-connections-control"><div><span>Connections</span><strong>{count}</strong></div><p>{visibleCount} visible · {hiddenCount} hidden</p><div className="choice-segments"><button disabled={visibleCount === 0} onClick={onHide}>Hide all</button><button disabled={hiddenCount === 0} onClick={onShow}>Show all</button></div></div>;
}

function ImageSourceDialog({ onClose, onChooseFile, onAddUrl }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const addUrl = async () => {
    if (!url.trim()) { setError("Enter an image URL."); return; }
    setBusy(true);
    setError("");
    try {
      await onAddUrl(url.trim());
      onClose();
    } catch (addError) {
      setError(addError instanceof Error ? addError.message : "MyMind could not load that image.");
    } finally {
      setBusy(false);
    }
  };
  useModalKeyboard(onClose, addUrl);
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <form className="modal compact-modal image-source-modal" role="dialog" aria-modal="true" aria-labelledby="image-source-title" onSubmit={(event) => { event.preventDefault(); addUrl(); }} onMouseDown={(event) => event.stopPropagation()}>
      <div className="modal-header"><h2 id="image-source-title">Add a picture</h2><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={19} /></button></div>
      <button type="button" className="image-upload-choice" onClick={onChooseFile}><Photo size={21} /><span><strong>Upload from device</strong><small>PNG, JPG, GIF, WebP, or SVG</small></span></button>
      <div className="image-source-divider"><span>or use a URL</span></div>
      <label>Image URL<input autoFocus type="url" inputMode="url" value={url} placeholder="https://example.com/image.png" aria-invalid={Boolean(error)} onChange={(event) => { setUrl(event.target.value); setError(""); }} /></label>
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" disabled={busy || !url.trim()}><LinkSimple size={16} /> {busy ? "Loading…" : "Add from URL"}</button></div>
    </form>
  </div>;
}

function ColorControl({ node, tone, onChange }) {
  const neutralColors = node.type === "text" ? [["#ffffff", "white"], ["#111318", "black"]] : [];
  const isPresetNeutral = neutralColors.some(([value]) => value === node.customColor?.toLowerCase());
  return <div className="inspector-field"><span>Colour</span><div className="color-options">{Object.keys(palette).map((color) => <button key={color} aria-label={`Use ${color}`} className={!node.customColor && node.color === color ? "selected" : ""} style={{ background: palette[color].accent }} onClick={() => onChange({ color, customColor: null })} />)}{neutralColors.map(([value, label]) => <button key={value} aria-label={`Use ${label}`} title={label} className={node.customColor?.toLowerCase() === value ? "selected" : ""} style={{ background: value }} onClick={() => onChange({ color: "custom", customColor: value })} />)}<CustomColorControl className={node.customColor && !isPresetNeutral ? "selected" : ""} label="Custom colour" value={node.customColor || tone.accent} onChange={(customColor) => onChange({ color: "custom", customColor })} /></div></div>;
}

function EdgeInspector({ edge, onChange, onHide, onDelete }) {
  if (!edge) return null;
  return <aside className="inspector connection-inspector">
    <div className="inspector-heading"><div><p className="eyebrow">Selected path</p><h2>Connection</h2></div><span className="inspector-node-icon connection-icon"><LinkSimple size={20} /></span></div>
    <label>Label<input value={edge.label || ""} onChange={(event) => onChange({ label: event.target.value })} placeholder="Connection label" /></label>
    <div className="inspector-field"><span>Line</span><div className="choice-segments"><button className={(edge.lineStyle || "solid") === "solid" ? "selected" : ""} onClick={() => onChange({ lineStyle: "solid" })}><i className="line-preview solid" />Solid</button><button className={edge.lineStyle === "dashed" ? "selected" : ""} onClick={() => onChange({ lineStyle: "dashed" })}><i className="line-preview dashed" />Dashed</button></div></div>
    <EndpointControl label="Start point" value={edgeEndpoint(edge, "start")} onChange={(startShape) => onChange({ startShape, endpointStyle: null })} />
    <EndpointControl label="End point" value={edgeEndpoint(edge, "end")} onChange={(endShape) => onChange({ endShape, endpointStyle: null })} />
    <button className="hide-connection" onClick={onHide}>Hide connection</button>
    <button className="remove-connection" onClick={onDelete}><Trash size={17} /> Remove connection</button>
    <p className="inspector-help">Hidden connections collapse their connected node cards too. Select the count on the remaining node to restore the cards and paths.</p>
  </aside>;
}

function EndpointControl({ label, value, onChange }) {
  return <div className="inspector-field"><span>{label}</span><div className="choice-segments endpoint-segments">{["none", "arrow", "circle"].map((shape) => <button key={shape} className={value === shape ? "selected" : ""} aria-label={`${shape} ${label.toLowerCase()}`} title={shape} onClick={() => onChange(shape)}><EndpointIcon shape={shape} /></button>)}</div></div>;
}

function LinkStyleToolbar({ node, style, onChange, onDelete }) {
  const embedded = node.linkDisplay === "embed";
  return <div className="node-style-toolbar link-style-toolbar" style={style} role="toolbar" aria-label="Link display" onPointerDown={(event) => event.stopPropagation()}>
    <button className={!embedded ? "active" : ""} onClick={() => onChange({ linkDisplay: "card", width: 300, height: 196 })}><LinkSimple size={16} /> Card</button>
    <button className={embedded ? "active" : ""} onClick={() => onChange({ linkDisplay: "embed", width: node.width && node.width > 300 ? node.width : 560, height: node.height && node.height > 196 ? node.height : 340 })}><GlobeHemisphereWest size={16} /> Iframe</button>
    <span className="node-toolbar-divider" />
    <a className="toolbar-link-action" href={node.linkUrl} target="_blank" rel="noopener noreferrer"><OpenExternal size={16} /> Open</a>
    <button className="toolbar-delete" aria-label="Delete link" onClick={onDelete}><Trash size={17} /></button>
  </div>;
}

function LinkDialog({ onClose, onAdd }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [displayMode, setDisplayMode] = useState("card");
  const submit = () => {
    const url = normaliseLinkUrl(value);
    if (!url) { setError("Enter a valid website address."); return; }
    onAdd(url, displayMode);
  };
  useModalKeyboard(onClose, submit);
  return <div className="modal-backdrop" onMouseDown={onClose}><form className="modal compact-modal link-modal" role="dialog" aria-modal="true" aria-labelledby="link-dialog-title" onSubmit={(event) => { event.preventDefault(); submit(); }} onMouseDown={(event) => event.stopPropagation()}>
    <div className="modal-header"><h2 id="link-dialog-title">Add a link</h2><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={19} /></button></div>
    <label>Website URL<input autoFocus type="url" inputMode="url" value={value} placeholder="https://example.com" aria-invalid={!!error} onChange={(event) => { setValue(event.target.value); setError(""); }} /></label>
    {error && <p className="field-error" role="alert">{error}</p>}
    <div className="link-display-picker" role="radiogroup" aria-label="Link display">
      <button type="button" role="radio" aria-checked={displayMode === "card"} className={displayMode === "card" ? "selected" : ""} onClick={() => setDisplayMode("card")}><LinkSimple size={18} /><span><strong>Preview card</strong><small>Title, description, and image</small></span></button>
      <button type="button" role="radio" aria-checked={displayMode === "embed"} className={displayMode === "embed" ? "selected" : ""} onClick={() => setDisplayMode("embed")}><GlobeHemisphereWest size={18} /><span><strong>Live iframe</strong><small>Interactive, resizable website</small></span></button>
    </div>
    <p className="dialog-note">Some websites block iframe embedding. If that happens, switch the element back to a preview card.</p>
    <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button"><LinkSimple size={16} /> Add {displayMode === "embed" ? "iframe" : "link"}</button></div>
  </form></div>;
}

function FlowGeneratorDialog({ onClose, onGenerate }) {
  const [value, setValue] = useState(ONBOARDING_FLOW_PROMPT);
  const [useSample, setUseSample] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useModalKeyboard(busy ? undefined : onClose);
  const submit = async () => {
    const text = value.trim();
    if (text.length < 20) { setError("Describe at least two steps so MyMind can build a useful flow."); return; }
    setBusy(true);
    setError("");
    try {
      await onGenerate({ text, useSample });
      onClose();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "MyMind could not generate this flow.");
      setBusy(false);
    }
  };
  return <div className="modal-backdrop flow-generator-backdrop" onMouseDown={busy ? undefined : onClose}>
    <form className="modal flow-generator-modal" role="dialog" aria-modal="true" aria-labelledby="flow-generator-title" onSubmit={(event) => { event.preventDefault(); submit(); }} onMouseDown={(event) => event.stopPropagation()}>
      <div className="modal-header">
        <div className="flow-generator-heading"><span><Sparkle size={19} /></span><div><h2 id="flow-generator-title">Generate a process flow</h2><p>Describe a journey and get editable nodes and connections.</p></div></div>
        <button type="button" className="icon-button" aria-label="Close dialog" disabled={busy} onClick={onClose}><X size={18} /></button>
      </div>
      <label className="flow-generator-field">Product journey
        <textarea autoFocus value={value} placeholder="For example: A customer signs up, verifies their email…" aria-invalid={!!error} onChange={(event) => { setValue(event.target.value); setUseSample(false); setError(""); }} />
      </label>
      <div className="flow-generator-sample-row">
        <button type="button" className={useSample ? "active" : ""} onClick={() => { setValue(ONBOARDING_FLOW_PROMPT); setUseSample(true); setError(""); }}><Workflow size={16} /> Use onboarding sample</button>
        <small>{useSample ? "Ready without an API key" : "Uses structured AI generation"}</small>
      </div>
      {error && <p className="field-error flow-generator-error" role="alert">{error}</p>}
      <div className="flow-generator-preview" aria-label="Generated flow preview">
        <span>Start</span><i /><span>Steps</span><i /><span>Decision</span><i /><span>Outcome</span>
      </div>
      <div className="modal-actions"><button type="button" className="secondary-button" disabled={busy} onClick={onClose}>Cancel</button><button className="primary-button" disabled={busy}><Sparkle size={16} /> {busy ? "Generating…" : useSample ? "Create sample flow" : "Generate flow"}</button></div>
    </form>
  </div>;
}

function CommandPalette({ commands, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  useModalKeyboard(onClose);
  useEffect(() => { inputRef.current?.focus(); }, []);
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? commands.filter((command) => command.label.toLowerCase().includes(needle)) : commands;
  }, [commands, query]);
  useEffect(() => { setActiveIndex(0); }, [results.length, query]);
  const run = (command) => {
    if (!command) return;
    onClose();
    command.run();
  };
  return <div className="popover-backdrop command-palette-backdrop" onMouseDown={onClose}>
    <div className="command-palette" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(event) => event.stopPropagation()}>
      <label className="command-palette-search">
        <ThinkingOrb />
        <input ref={inputRef} value={query} placeholder="What do you want to create?" aria-label="Search commands and actions" autoComplete="off" onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
          if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((index) => Math.min(index + 1, results.length - 1)); }
          else if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((index) => Math.max(index - 1, 0)); }
          else if (event.key === "Enter") { event.preventDefault(); run(results[activeIndex]); }
        }} />
      </label>
      {results.length > 0 && <div className="command-palette-results" role="listbox">
        {results.map((command, index) => <button key={command.id} type="button" role="option" aria-selected={index === activeIndex} className={index === activeIndex ? "active" : ""} onMouseEnter={() => setActiveIndex(index)} onClick={() => run(command)}>
          <command.icon size={17} />
          <span>{command.label}</span>
          {command.shortcut && <kbd>{command.shortcut}</kbd>}
        </button>)}
      </div>}
      {!results.length && <p className="command-palette-empty">No matching commands</p>}
    </div>
  </div>;
}

function ShortcutsDialog({ onClose }) {
  useModalKeyboard(onClose, onClose);
  const shortcuts = [
    ["V", "Pointer / select tool"],
    ["H", "Hand / canvas pan tool"],
    ["L", "Link nodes"],
    ["N", "Add a node"],
    ["T", "Add a text block"],
    ["I", "Open the Heroicons browser"],
    ["P", "Upload a picture"],
    ["S", "Open the shapes menu"],
    ["K", "Add a website link"],
    ["D", "Draw with the pen tool"],
    ["A", "Add a numbered canvas annotation"],
    ["⌘ / Ctrl + Z", "Undo"],
    ["⌘ / Ctrl + K", "Open the command palette"],
    ["⇧⌘ Z / Ctrl + Y", "Redo"],
    ["⌘ / Ctrl + X", "Redo (MyMind shortcut)"],
    ["⌘ / Ctrl + D", "Duplicate selected canvas elements"],
    ["⌘ / Ctrl + A", "Select all canvas elements"],
    ["⌘ / Ctrl + G", "Group selected elements"],
    ["⇧⌘ / Ctrl + G", "Ungroup selected elements"],
    ["⌘ / Ctrl + +", "Zoom in around the canvas centre"],
    ["⌘ / Ctrl + −", "Zoom out around the canvas centre"],
    ["⌘ / Ctrl + C", "Copy selected canvas elements"],
    ["⌘ / Ctrl + V", "Paste elements, links, or clipboard images"],
    ["⌘ / Ctrl + [", "Send selected elements to the back"],
    ["⌘ / Ctrl + ]", "Bring selected elements to the front"],
    ["Shift + draw", "Snap the stroke to a straight 15° line"],
    ["Space + drag", "Temporarily pan the canvas"],
    ["Tab", "Add a child to the selected node"],
    ["Enter / Space", "Select a focused node"],
    ["Delete", "Remove selected nodes or paths"],
    ["Esc", "Cancel inline editing, close a modal, or cancel linking"],
    ["⌘ / Ctrl + 0", "Reset the canvas view"],
  ];
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal shortcuts-modal" role="dialog" aria-modal="true" aria-labelledby="shortcuts-dialog-title" onMouseDown={(event) => event.stopPropagation()}>
    <div className="modal-header"><h2 id="shortcuts-dialog-title">Keyboard shortcuts</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={20} /></button></div>
    <div className="shortcuts-list">{shortcuts.map(([keys, action]) => <div key={keys}><kbd>{keys}</kbd><span>{action}</span></div>)}</div>
    <div className="modal-actions"><button className="primary-button" onClick={onClose}>Done</button></div>
  </div></div>;
}

function GuestWelcomeModal({ accessMode, onClose }) {
  const canEdit = accessMode === "editor";
  useModalKeyboard(onClose, onClose);
  return <div className="modal-backdrop guest-welcome-backdrop">
    <section className="modal guest-welcome-modal" role="dialog" aria-modal="true" aria-labelledby="guest-welcome-title">
      <div className="guest-welcome-art">
        <img src={`${APP_BASE}assets/mymind-cloud-welcome.webp`} alt="A fuzzy blue cloud mascot waving hello" />
      </div>
      <div className="guest-welcome-copy">
        <h2 id="guest-welcome-title">Welcome to Christine’s canvas</h2>
        <p>{canEdit
          ? "You’ve got editing powers. Add ideas, draw questionable doodles, move things around, and leave comments."
          : "You’re in viewer mode. Roam around, peek at every idea, and leave comments. The furniture stays put."}</p>
        <div className="guest-welcome-tips">
          <div><kbd>?</kbd><span><strong>Meet your shortcuts</strong><small>Press ? anytime for the full cheat sheet.</small></span></div>
          <div><kbd>Space</kbd><span><strong>Glide around</strong><small>Hold Space and drag to roam the canvas.</small></span></div>
          {canEdit
            ? <div><kbd>D</kbd><span><strong>Doodle freely</strong><small>Pick the pen, then turn thoughts into squiggles.</small></span></div>
            : <div><kbd>A</kbd><span><strong>Leave a tiny note</strong><small>Add a comment wherever a thought pops up.</small></span></div>}
        </div>
        <p className="guest-visibility-note">Anything you put here, Christine can see it. Yes, even that doodle. 👀</p>
        <div className="modal-actions">
          <button className="primary-button" autoFocus onClick={onClose}>{canEdit ? "Let’s make a tiny mess" : "Let me have a look"}</button>
        </div>
      </div>
    </section>
  </div>;
}

function ExportPanel({ scope, setScope, hasSelection, ready, busy, onDownload, onClose, onExport }) {
  useModalKeyboard(onClose, () => onExport("pdf"));
  return <aside className="inspector export-panel floating-side-panel" aria-labelledby="export-dialog-title">
    <div className="floating-panel-header"><h2 id="export-dialog-title">Export canvas</h2><div><button className="icon-button" aria-label="Close export panel" onClick={onClose}><X size={18} /></button></div></div>
    <div className="segmented"><button className={scope === "all" ? "active" : ""} onClick={() => setScope("all")}>Whole canvas</button><button disabled={!hasSelection} className={scope === "selected" ? "active" : ""} onClick={() => setScope("selected")}>Selected items</button></div>
    {!hasSelection && <p className="dialog-note">Select one or more nodes to enable a focused export.</p>}
    <div className="export-grid">
      <button onClick={() => onExport("mymind")}><FileText size={27} weight="duotone" /><span><strong>MyMind</strong><small>Reopen and keep editing</small></span></button>
      <button onClick={() => onExport("pdf")}><FilePdf size={27} weight="duotone" /><span><strong>PDF</strong><small>Ready to present</small></span></button>
      <button onClick={() => onExport("jpg")}><FileJpg size={27} weight="duotone" /><span><strong>JPG</strong><small>Easy to share</small></span></button>
      <button onClick={() => onExport("png")}><Photo size={27} weight="duotone" /><span><strong>PNG</strong><small>Crisp raster image</small></span></button>
      <button onClick={() => onExport("gif")}><Play size={27} weight="duotone" /><span><strong>GIF</strong><small>Static GIF snapshot</small></span></button>
      <button onClick={() => onExport("svg")}><FileSvg size={27} weight="duotone" /><span><strong>SVG</strong><small>Editable vector</small></span></button>
    </div>
    {busy && <p className="dialog-note" role="status">Preparing your export…</p>}
    {ready && <div className="export-ready" role="status"><span>{ready.filename} is ready</span><button className="secondary-button" onClick={onDownload}>Download file</button></div>}
  </aside>;
}

function CommentsPanel({ comments, onSelect, onClose }) {
  useModalKeyboard(onClose);
  return <aside className="inspector comments-panel floating-side-panel" aria-labelledby="comments-panel-title">
    <div className="floating-panel-header"><div><h2 id="comments-panel-title">Comments</h2><small>{comments.length} {comments.length === 1 ? "comment" : "comments"}</small></div><button className="icon-button" aria-label="Close comments panel" onClick={onClose}><X size={18} /></button></div>
    <div className="comments-panel-list">
      {comments.length ? comments.map(({ annotation, pageId, pageName }) => <article className="comments-panel-item" key={`${pageId}-${annotation.id}`}>
        <button className="comment-jump" aria-label={`Go to comment ${annotation.number}`} title={`Go to comment ${annotation.number}`} onClick={() => onSelect({ annotation, pageId })}>{annotation.number}</button>
        <div><div><strong>{annotation.author || "Guest"}</strong><small>{pageName || "Canvas"}</small></div><p>{annotation.comment}</p>{(annotation.replies || []).length > 0 && <span>{annotation.replies.length} {(annotation.replies || []).length === 1 ? "reply" : "replies"}</span>}</div>
      </article>) : <div className="comments-panel-empty"><ChatCircleDots size={24} /><strong>No comments yet</strong><p>Use the comment tool to leave a note on the canvas.</p></div>}
    </div>
  </aside>;
}

function ShareDialog({ document, url, publishing, ready: _ready, onToggle, onToggleGuestEditing, onClose }) {
  const [copied, setCopied] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const pages = Array.isArray(document.pages) ? document.pages : [];
  const [embedPageId, setEmbedPageId] = useState(document.activePageId || pages[0]?.id || "");
  const linkReady = document.shared;
  const embedPage = pages.find((page) => page.id === embedPageId) || pages[0];
  const embedPageName = String(embedPage?.name || "Page");
  const embedUrlObject = new URL(url);
  embedUrlObject.searchParams.set("page", embedPage?.id || document.activePageId);
  embedUrlObject.searchParams.set("embed", "1");
  const embedUrl = embedUrlObject.toString();
  const embedTitle = `${String(document.title || "MyMind canvas")} — ${embedPageName}`.replace(/["<>]/g, "");
  const embedCode = `<iframe src="${embedUrl}" title="${embedTitle}" loading="lazy" style="width:100%;height:720px;border:0;border-radius:8px;" allow="fullscreen"></iframe>`;
  const copy = async () => {
    if (!linkReady) return;
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  const copyEmbed = async () => {
    if (!linkReady) return;
    await navigator.clipboard?.writeText(embedCode);
    setCopiedEmbed(true);
    setTimeout(() => setCopiedEmbed(false), 1400);
  };
  useModalKeyboard(onClose, linkReady ? copy : onToggle);
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal share-modal" role="dialog" aria-modal="true" aria-labelledby="share-dialog-title" onMouseDown={(e) => e.stopPropagation()}>
    <div className="modal-header"><h2 id="share-dialog-title">Share this canvas</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={20} /></button></div>
    <div className="share-status"><span className={document.shared ? "live" : ""}><ShareNetwork size={21} /></span><div><strong>{publishing ? "Publishing shared link…" : document.shared ? "Anyone with the link can access" : "This canvas is private"}</strong><small>{document.guestEditable ? "Guests can edit this canvas." : "Guests can view and comment."}</small></div><button className={`switch ${document.shared ? "on" : ""}`} aria-label="Toggle shared link" disabled={publishing} onClick={onToggle}><i /></button></div>
    <div className={`share-status guest-edit-status ${!document.shared ? "disabled" : ""}`}><span className={document.guestEditable ? "live" : ""}><PencilIcon width="20" /></span><div><strong>Allow guest editing</strong><small>Anyone with the shared link can change canvas content.</small></div><button className={`switch ${document.guestEditable ? "on" : ""}`} aria-label="Toggle guest editing" disabled={!document.shared} onClick={onToggleGuestEditing}><i /></button></div>
    <div className={`copy-field ${!linkReady ? "disabled" : ""}`}><span>{url}</span><button disabled={!linkReady} onClick={copy}>{copied ? <Check size={18} /> : <Copy size={18} />}{copied ? "Copied" : "Copy"}</button></div>
    <div className={`embed-share-block ${!linkReady ? "disabled" : ""}`}>
      <div><strong>Embed a specific page</strong><small>Choose which page opens inside the embedded canvas.</small></div>
      <label className="embed-page-picker">
        <span>Page to embed</span>
        <select value={embedPage?.id || ""} disabled={!linkReady} onChange={(event) => { setEmbedPageId(event.target.value); setCopiedEmbed(false); }}>
          {pages.map((page, index) => <option key={page.id} value={page.id}>{page.name || `Page ${index + 1}`}</option>)}
        </select>
      </label>
      <code>{embedCode}</code>
      <button className="secondary-button" disabled={!linkReady} onClick={copyEmbed}>{copiedEmbed ? <Check size={16} /> : <Copy size={16} />}{copiedEmbed ? "Copied embed" : "Copy iframe"}</button>
    </div>
  </div></div>;
}

function LoadingScreen({ message = "Loading…", progress = 0, slow = false }) {
  const percentage = Math.max(0, Math.min(100, Math.round(progress)));
  return <div className="app-loading" role="status" aria-live="polite">
    <Brand />
    <div className="loading-card">
      <span><ArrowPathIcon width="24" /></span>
      <strong>{message}</strong>
      <div className="loading-progress" aria-label={`${percentage}% loaded`}><i><b style={{ width: `${percentage}%` }} /></i><em>{percentage}%</em></div>
      <small>{slow ? "This canvas is larger than usual. We are still loading it safely." : "Getting the latest version ready."}</small>
      {slow && <button type="button" className="secondary-button" onClick={() => window.location.reload()}>Retry loading</button>}
    </div>
  </div>;
}

function NotFound() {
  return <div className="not-found"><Brand /><div><span><FolderOpen size={28} /></span><h1>Canvas not found</h1><p>This link may be private, deleted, or mistyped.</p><button className="primary-button" onClick={() => navigate("/")}>Go to dashboard</button></div></div>;
}

function ServiceUnavailable() {
  return <div className="not-found"><Brand /><div><span><Database size={28} /></span><h1>Canvas is temporarily unavailable</h1><p>The shared canvas could not be loaded from the server. Your link may still be valid—please try again.</p><button className="primary-button" onClick={() => window.location.reload()}>Try again</button></div></div>;
}

function toDataUri(url) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  return fetch(url, { mode: "cors", signal: controller.signal }).then((response) => {
    if (!response.ok) throw new Error("Image request failed");
    return response.blob();
  }).then((blob) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read image data"));
    reader.readAsDataURL(blob);
  })).finally(() => window.clearTimeout(timeout));
}

function downloadBlob(blob, filename) {
  if (!(blob instanceof Blob) || blob.size === 0) throw new Error("Export produced an empty file");
  const url = URL.createObjectURL(blob);
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  window.document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function rasterizeSvg(svg, width, height, format) {
  const source = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  const image = new Image();
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      URL.revokeObjectURL(source);
      callback(value);
    };
    const timeout = window.setTimeout(() => finish(reject, new Error("Export rendering timed out")), 15000);
    image.onload = () => {
    try {
      const canvas = window.document.createElement("canvas");
      const maxPixels = 16000000;
      const maxDimension = format === "gif" ? 1600 : 4096;
      const scale = Math.min(2, maxDimension / Math.max(width, height), Math.sqrt(maxPixels / Math.max(1, width * height)));
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      const context = canvas.getContext("2d");
      context.fillStyle = "#f7f8fb";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      if (format === "jpg") {
        finish(resolve, dataUrlToBlob(canvas.toDataURL("image/jpeg", .94)));
      } else if (format === "png") {
        finish(resolve, dataUrlToBlob(canvas.toDataURL("image/png")));
      } else if (format === "gif") {
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        finish(resolve, new Blob([encodeStaticGif(pixels, canvas.width, canvas.height)], { type: "image/gif" }));
      } else {
        const jpg = canvas.toDataURL("image/jpeg", .94);
        const landscape = width >= height;
        const pageScale = Math.min(1, 14400 / Math.max(width, height));
        const pageWidth = Math.max(1, width * pageScale);
        const pageHeight = Math.max(1, height * pageScale);
        const pdf = new jsPDF({ orientation: landscape ? "landscape" : "portrait", unit: "pt", format: [pageWidth, pageHeight] });
        pdf.addImage(jpg, "JPEG", 0, 0, pageWidth, pageHeight);
        finish(resolve, pdf.output("blob"));
      }
    } catch (error) {
      finish(reject, error);
    }
    };
    image.onerror = () => {
      finish(reject, new Error("Could not rasterize the export SVG"));
    };
    image.src = source;
  });
}

function dataUrlToBlob(dataUrl) {
  const [header, contents] = dataUrl.split(",");
  const mimeType = header.match(/data:([^;]+)/)?.[1] || "application/octet-stream";
  const binary = window.atob(contents);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new Blob([bytes], { type: mimeType });
}

function encodeStaticGif(rgba, width, height) {
  const bytes = [];
  const pushText = (value) => [...value].forEach((char) => bytes.push(char.charCodeAt(0)));
  const pushWord = (value) => bytes.push(value & 255, (value >> 8) & 255);
  pushText("GIF89a");
  pushWord(width); pushWord(height);
  bytes.push(0xf7, 0, 0);
  for (let index = 0; index < 256; index += 1) {
    const red = (index >> 5) & 7;
    const green = (index >> 2) & 7;
    const blue = index & 3;
    bytes.push(Math.round(red * 255 / 7), Math.round(green * 255 / 7), Math.round(blue * 255 / 3));
  }
  bytes.push(0x2c, 0, 0, 0, 0);
  pushWord(width); pushWord(height);
  bytes.push(0, 8);
  const compressed = [];
  let bitBuffer = 0;
  let bitCount = 0;
  const writeCode = (code) => {
    bitBuffer |= code << bitCount;
    bitCount += 9;
    while (bitCount >= 8) {
      compressed.push(bitBuffer & 255);
      bitBuffer >>= 8;
      bitCount -= 8;
    }
  };
  writeCode(256);
  let sinceClear = 0;
  for (let offset = 0; offset < rgba.length; offset += 4) {
    if (sinceClear >= 250) { writeCode(256); sinceClear = 0; }
    writeCode(((rgba[offset] >> 5) << 5) | ((rgba[offset + 1] >> 5) << 2) | (rgba[offset + 2] >> 6));
    sinceClear += 1;
  }
  writeCode(257);
  if (bitCount) compressed.push(bitBuffer & 255);
  for (let offset = 0; offset < compressed.length; offset += 255) {
    const block = compressed.slice(offset, offset + 255);
    bytes.push(block.length, ...block);
  }
  bytes.push(0, 0x3b);
  return new Blob([new Uint8Array(bytes)], { type: "image/gif" });
}
