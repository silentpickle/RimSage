import { argv, CryptoHasher, Glob, file, write } from 'bun'
import { rm } from 'node:fs/promises'
import { resolve, sep, join } from 'node:path'
import { sourcePath, sourceProvenancePath } from '../utils/env'
import { formatCount, formatDuration } from '../utils/format'

const [, , path, assemblyPath, gameVersionPath] = argv

if (!path || Boolean(assemblyPath) !== Boolean(gameVersionPath)) {
  console.error('Usage: bun run import:csharp <source-dir> [assembly-dll game-Version.txt]')
  process.exit(1)
}

const provenance = assemblyPath && gameVersionPath
  ? {
      gameVersion: (await file(gameVersionPath).text()).trim(),
      inputAssemblySha256: new CryptoHasher('sha256').update(await file(assemblyPath).arrayBuffer()).digest('hex'),
    }
  : null

const startedAt = performance.now()
const root = resolve(path)
const glob = new Glob('**/*.cs')
const paths: string[] = []

for await (const relativePath of glob.scan({ cwd: root, onlyFiles: true })) {
  if (relativePath.startsWith('_') || relativePath.startsWith('-')) {
    continue
  }

  paths.push(relativePath)
}

if (paths.length === 0) {
  console.error(`No C# files found in ${root}`)
  process.exit(1)
}

// Imports are snapshots: clear the destination so removed files cannot linger.
await rm(sourceProvenancePath, { force: true })
await rm(sourcePath, { recursive: true, force: true })

const CONCURRENCY = 32

for (let i = 0; i < paths.length; i += CONCURRENCY) {
  await Promise.all(
    paths.slice(i, i + CONCURRENCY).map(relativePath => {
      const partPath = relativePath.includes(sep)
        ? relativePath
        : join('Global', relativePath)

      return write(join(sourcePath, partPath), file(join(root, relativePath)))
    }),
  )
}

if (provenance) {
  await write(sourceProvenancePath, JSON.stringify(provenance))
}

console.log(
  `Imported ${formatCount(paths.length)} C# files (${formatDuration(performance.now() - startedAt)})`,
)
