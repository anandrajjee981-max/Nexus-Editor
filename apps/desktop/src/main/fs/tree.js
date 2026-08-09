const fs = require('fs').promises;
const path = require('path');

const IGNORED = new Set(['node_modules', '.git', 'dist', '.DS_Store']);

async function buildFileTree(folderPath) {
  const entries = await fs.readdir(folderPath, { withFileTypes: true });
  const children = [];

  for (const entry of entries) {
    if (IGNORED.has(entry.name)) continue;

    const fullPath = path.join(folderPath, entry.name);

    if (entry.isDirectory()) {
      children.push({
        name: entry.name,
        path: fullPath,
        type: 'directory',
        children: await buildFileTree(fullPath), // recursion
      });
    } else {
      children.push({
        name: entry.name,
        path: fullPath,
        type: 'file',
      });
    }
  }

  return children;
}
export { buildFileTree };