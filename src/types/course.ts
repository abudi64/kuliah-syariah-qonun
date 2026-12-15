export type UiLang = 'ar' | 'id';
export type DrawerTab = 'ar' | 'trans' | 'id' | 'all';
export type CourseCategory = 'Qonun' | 'Syariah' | 'Umum';

export interface MindMapNode {
  id: string;
  branch: string;
  arTitle: string;
  idTitle: string;
  arSyarah: string;
  arSummary?: string;
  idTrans: string;
  idSyarah: string;
  examTrap?: string;
  children?: MindMapNode[];
}

export interface BranchMeta {
  id: string;
  hex: string;
  arLabel: string;
  idLabel: string;
  shortArLabel?: string;
  shortIdLabel?: string;
}

export interface CourseData {
  slug: string;
  semester: number;
  category: CourseCategory;
  examTag?: string;
  arTitle: string;
  idTitle: string;
  descriptionAr: string;
  descriptionId: string;
  reference?: string;
  branches: BranchMeta[];
  tree: MindMapNode;
}

export interface IndexedNode {
  node: MindMapNode;
  parentId: string | null;
  searchHaystack: string;
}

export interface PositionedNode {
  node: MindMapNode;
  x: number;
  y: number;
  width: number;
  height: number;
  subHeight: number;
}

export interface LayoutResult {
  positions: Map<string, PositionedNode>;
  stageWidth: number;
  stageHeight: number;
}
