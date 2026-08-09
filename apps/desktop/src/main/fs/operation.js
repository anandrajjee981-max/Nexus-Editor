const fs = require('fs').promises;
const path = require('path');
async function readFolder(folderPath) {
  const entries = await fs.readdir(folderPath, { withFileTypes: true });

  return entries.map((entry) => ({
    name: entry.name,
    path: path.join(folderPath, entry.name),
    isDirectory: entry.isDirectory(),
  }));
}

async function readFile(filePath) {
  return fs.readFile(filePath, 'utf-8');
}
async function writeFile(filePath, content) {
  await fs.writeFile(filePath, content, 'utf-8');
  return { success: true };
}
async function deleteFile(filePath) {
  await fs.rm(filePath, { force: true });
  return { success: true };
}
async function renamePath(oldPath, newPath) {
  await fs.rename(oldPath, newPath);
  return { success: true };
}

export { readFolder, readFile, writeFile, deleteFile, renamePath };