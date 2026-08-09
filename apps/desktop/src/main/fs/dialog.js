const { dialog } = require('electron');
async function openFolderDialog() {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory'],
  });

  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }

  return result.filePaths[0]; // absolute path to the chosen folder
}
export { openFolderDialog };