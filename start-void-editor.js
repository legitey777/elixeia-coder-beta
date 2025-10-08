const vscode = require('vscode');
const path = require('path');

// Auto-open the current workspace folder
function activate(context) {
    console.log('Void Editor startup extension activated');

    // Open the current workspace folder
    const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
    if (!workspaceFolder) {
        // If no folder is open, open the current directory
        const currentDir = vscode.Uri.file(process.cwd());
        vscode.commands.executeCommand('vscode.openFolder', currentDir);
    }

    // Open the test.js file if it exists
    const testFile = path.join(process.cwd(), 'test.js');
    vscode.workspace.openTextDocument(testFile).then(doc => {
        vscode.window.showTextDocument(doc);
    }).catch(err => {
        console.log('test.js not found, continuing...');
    });
}

function deactivate() {
    console.log('Void Editor startup extension deactivated');
}

module.exports = {
    activate,
    deactivate
};
