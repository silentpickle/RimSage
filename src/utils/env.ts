import { join } from 'node:path'

export const root = join(import.meta.dir, '../../')
const distPath = join(root, 'dist')

export const assetsPath = join(distPath, 'assets')
export const versionPath = join(distPath, 'Version.txt')
export const defsPath = join(assetsPath, 'Defs')
export const sourcePath = join(assetsPath, 'Source')
export const sourceProvenancePath = join(distPath, 'source-provenance.json')
export const indexDbPath = join(distPath, 'index.db')
