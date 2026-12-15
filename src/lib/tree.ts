import { IndexedNode, LayoutResult, MindMapNode, PositionedNode } from '@/types/course';
import { normalizeSearchText } from './text';

export const NODE_WIDTH = 264;
export const H_GAP = 76;
export const V_GAP = 20;
const STAGE_PADDING = 64;

export function indexCourseTree(root: MindMapNode): {
  nodeMap: Map<string, MindMapNode>;
  parentMap: Map<string, string>;
  flatNodes: MindMapNode[];
  indexedNodes: IndexedNode[];
} {
  const nodeMap = new Map<string, MindMapNode>();
  const parentMap = new Map<string, string>();
  const flatNodes: MindMapNode[] = [];
  const indexedNodes: IndexedNode[] = [];

  function walk(node: MindMapNode, parentId: string | null) {
    nodeMap.set(node.id, node);
    flatNodes.push(node);
    if (parentId) parentMap.set(node.id, parentId);

    const searchHaystack = normalizeSearchText(
      [
        node.arTitle,
        node.idTitle,
        node.arSyarah,
        node.arSummary ?? '',
        node.idTrans,
        node.idSyarah,
        node.examTrap ?? '',
      ].join(' ')
    );

    indexedNodes.push({ node, parentId, searchHaystack });
    if (node.children) {
      node.children.forEach((child) => walk(child, node.id));
    }
  }

  walk(root, null);
  return { nodeMap, parentMap, flatNodes, indexedNodes };
}

export function countTreeNodes(node: MindMapNode): number {
  let count = 1;
  if (node.children) {
    for (const child of node.children) {
      count += countTreeNodes(child);
    }
  }
  return count;
}

/**
 * Estimates node height dynamically so wrapped Arabic titles, badges,
 * and optional Indonesian subtitles never overlap neighboring cards.
 */
export function estimateNodeHeight(
  node: MindMapNode,
  showBilingualSub: boolean,
  isMastered: boolean
): number {
  const hasTopRow = isMastered || Boolean(node.examTrap) || node.id === 'root';
  const titleLines = Math.max(1, Math.ceil(node.arTitle.length / 26));
  const titleHeight = titleLines * 22;
  const topRowHeight = hasTopRow ? 22 : 0;
  const subHeight = showBilingualSub ? 24 : 0;
  const verticalPadding = 26;
  return Math.max(88, verticalPadding + topRowHeight + titleHeight + subHeight);
}

export function computeTreeLayout(
  root: MindMapNode,
  expandedIds: Set<string>,
  showBilingualSub: boolean,
  masteredIds: Set<string>
): LayoutResult {
  const heightMap = new Map<string, number>();
  const subHeightMap = new Map<string, number>();

  function computeSubHeight(node: MindMapNode): number {
    const h = estimateNodeHeight(node, showBilingualSub, masteredIds.has(node.id));
    heightMap.set(node.id, h);

    if (!node.children || node.children.length === 0 || !expandedIds.has(node.id)) {
      subHeightMap.set(node.id, h);
      return h;
    }

    let total = 0;
    node.children.forEach((child, idx) => {
      total += computeSubHeight(child);
      if (idx < node.children!.length - 1) total += V_GAP;
    });

    const subH = Math.max(h, total);
    subHeightMap.set(node.id, subH);
    return subH;
  }

  function getMaxDepth(node: MindMapNode, depth = 0): number {
    if (!node.children || node.children.length === 0 || !expandedIds.has(node.id)) {
      return depth;
    }
    return Math.max(...node.children.map((child) => getMaxDepth(child, depth + 1)));
  }

  const rootSubHeight = computeSubHeight(root);
  const maxDepth = getMaxDepth(root);
  const positions = new Map<string, PositionedNode>();

  function assign(node: MindMapNode, depth: number, topY: number) {
    const h = heightMap.get(node.id) ?? 88;
    const subH = subHeightMap.get(node.id) ?? h;
    const x = (maxDepth - depth) * (NODE_WIDTH + H_GAP) + STAGE_PADDING;
    const y = topY + (subH - h) / 2;

    positions.set(node.id, {
      node,
      x,
      y,
      width: NODE_WIDTH,
      height: h,
      subHeight: subH,
    });

    if (node.children && node.children.length > 0 && expandedIds.has(node.id)) {
      const childrenTotal = node.children.reduce(
        (acc, c, i) => acc + (subHeightMap.get(c.id) ?? 88) + (i > 0 ? V_GAP : 0),
        0
      );
      let currentY = topY;
      if (childrenTotal < subH) {
        currentY += (subH - childrenTotal) / 2;
      }
      for (const child of node.children) {
        assign(child, depth + 1, currentY);
        currentY += (subHeightMap.get(child.id) ?? 88) + V_GAP;
      }
    }
  }

  assign(root, 0, STAGE_PADDING);

  const stageWidth = (maxDepth + 1) * (NODE_WIDTH + H_GAP) + STAGE_PADDING * 2;
  const stageHeight = rootSubHeight + STAGE_PADDING * 2;

  return { positions, stageWidth, stageHeight };
}
