import * as vscode from "vscode";
import * as path from "path";

export class UpdateLogManager {
  // Check if the document has a header and if we need to append a log
  public getUpdateEdits(
    document: vscode.TextDocument,
    author: string,
    date: string
  ): vscode.TextEdit[] {
    const text = document.getText();
    const headerEndMarker = `** Date         Developer           Descriptions`;
    const logHeaderIndex = text.indexOf(headerEndMarker);

    if (logHeaderIndex === -1) {
      return []; // No header found
    }

    const separatorMarker = `** ======================================================`;
    const separatorIndex = text.indexOf(separatorMarker, logHeaderIndex);

    if (separatorIndex === -1) {
      return [];
    }

    // Find where the logs begin (after the separator)
    const logStartIndex = separatorIndex + separatorMarker.length;
    // Search for the end of the comment block
    // Assumes standard block comment endings '-->' or '*/'
    const commentEndRegex = /(\*\/|-->)/g;
    commentEndRegex.lastIndex = logStartIndex;
    const match = commentEndRegex.exec(text);

    if (!match) {
      return [];
    }

    const logsEndIndex = match.index;
    const logsSection = text.substring(logStartIndex, logsEndIndex);
    const lines = logsSection.split("\n").filter((l) => l.trim().length > 0);

    // Check the last line
    if (lines.length > 0) {
      const lastLine = lines[lines.length - 1];
      // Match pattern: ** YYYY-MM-DD
      // Using a simple check
      if (lastLine.includes(date) && lastLine.includes(author)) {
        return []; // Already has an entry for today by this author
      }
    }

    // Add new line
    // We insert before the closing comment tag
    // Ideally we follow the indentation of the previous line, but usually it's just `** `
    const insertPosition = document.positionAt(logsEndIndex);
    // Ensure we start on a new line if not already
    const prefix =
      document.getText(
        new vscode.Range(insertPosition.translate(0, -1), insertPosition)
      ) === "\n"
        ? ""
        : "\n";
    const newEntry = `${prefix}** ${date}     ${author.padEnd(18)}Update`;

    return [vscode.TextEdit.insert(insertPosition, newEntry)];
  }
}
