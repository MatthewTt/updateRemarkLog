import * as vscode from "vscode";
import { HeaderGenerator } from "./headerGenerator";
import { UpdateLogManager } from "./updateLog";

export function activate(context: vscode.ExtensionContext) {
  const generator = new HeaderGenerator();
  const updateLogManager = new UpdateLogManager();

  // Command to add header
  const disposable = vscode.commands.registerCommand(
    "update-remark-log.addHeader",
    async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showErrorMessage("No active file found.");
        return;
      }

      const config = vscode.workspace.getConfiguration("updateRemarkLog");
      const author = config.get<string>("author") || "Guest";

      const description = await vscode.window.showInputBox({
        prompt: "Enter business scenario description",
        placeHolder: "Example: Daily Report Form",
      });

      if (description === undefined) {
        return; // User cancelled
      }

      const date = new Date().toISOString().split("T")[0];

      const header = generator.generate(
        {
          description: description,
          author: author,
          date: date,
        },
        editor.document.languageId
      );

      if (!header) {
        vscode.window.showErrorMessage(
          `Language "${editor.document.languageId}" not supported for auto-header.`
        );
        return;
      }

      editor.edit((editBuilder) => {
        editBuilder.insert(new vscode.Position(0, 0), header);
      });
    }
  );

  context.subscriptions.push(disposable);

  // On Save Listener
  context.subscriptions.push(
    vscode.workspace.onWillSaveTextDocument((event) => {
      const document = event.document;
      // Skip if not a project file or specific schemes?
      // For now, checks are inside getUpdateEdits (looks for header)

      const config = vscode.workspace.getConfiguration("updateRemarkLog");
      const author = config.get<string>("author") || "Guest";
      const date = new Date().toISOString().split("T")[0];

      const edits = updateLogManager.getUpdateEdits(document, author, date);

      if (edits.length > 0) {
        event.waitUntil(Promise.resolve(edits));
      }
    })
  );
}

export function deactivate() {}
