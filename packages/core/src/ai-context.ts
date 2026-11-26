import type {
  ComponentAIContextSnapshot,
  ComponentHierarchyItem,
  GrabSelection,
} from './types.ts'

export const formatHierarchyChain = (hierarchy?: ComponentHierarchyItem[]): string | undefined => {
  if (!hierarchy || hierarchy.length === 0)
    return undefined
  return hierarchy.map(item => `\`${item.componentName}\``).join(' > ')
}

export const createAIContextSnapshot = (
  _element: Element,
  selection: GrabSelection,
): ComponentAIContextSnapshot => {
  const route = typeof window !== 'undefined'
    ? `${window.location.pathname}${window.location.search}${window.location.hash}`
    : '/'

  return {
    componentName: selection.componentName,
    filePath: selection.filePath,
    line: selection.line,
    column: selection.column,
    route,
    hierarchy: selection.hierarchy,
  }
}

const formatSnapshotTargetLines = (snapshot: ComponentAIContextSnapshot): string[] => {
  const sourceLoc = snapshot.filePath
    ? `@${snapshot.filePath}${snapshot.line ? `:${snapshot.line}${snapshot.column ? `:${snapshot.column}` : ''}` : ''}`
    : ''

  const lines: string[] = []
  if (sourceLoc)
    lines.push(sourceLoc)
  else if (snapshot.componentName)
    lines.push(`<${snapshot.componentName} />`)
  else
    lines.push('Target Component')

  const hierarchyStr = formatHierarchyChain(snapshot.hierarchy)
  if (hierarchyStr)
    lines.push(`Hierarchy: ${hierarchyStr}`)

  return lines
}

export const deduplicateAIContextSnapshots = (
  snapshots: ComponentAIContextSnapshot[],
): ComponentAIContextSnapshot[] => {
  const seen = new Set<string>()
  const unique: ComponentAIContextSnapshot[] = []

  for (const snapshot of snapshots) {
    const key = snapshot.filePath
      ? `${snapshot.filePath}:${snapshot.line ?? ''}:${snapshot.column ?? ''}:${snapshot.componentName ?? ''}`
      : (snapshot.componentName ? `component:${snapshot.componentName}` : '')

    if (key && seen.has(key))
      continue
    if (key)
      seen.add(key)

    unique.push(snapshot)
  }

  return unique
}

export const formatAIContextMarkdown = (snapshot: ComponentAIContextSnapshot): string => {
  const lines = formatSnapshotTargetLines(snapshot)

  if (snapshot.route)
    lines.push(`Route: ${snapshot.route}`)

  return lines.join('\n')
}

export const formatBatchAIContextMarkdown = (snapshots: ComponentAIContextSnapshot[]): string => {
  const unique = deduplicateAIContextSnapshots(snapshots)
  if (unique.length === 0)
    return ''
  if (unique.length === 1)
    return formatAIContextMarkdown(unique[0])

  const blocks = unique.map(snapshot => formatSnapshotTargetLines(snapshot).join('\n'))
  const route = unique.find(snapshot => snapshot.route)?.route
  if (route)
    blocks.push(`Route: ${route}`)

  return blocks.join('\n\n')
}
