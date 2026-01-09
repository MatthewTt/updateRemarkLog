import * as vscode from "vscode";
import * as path from "path";

export interface HeaderInfo {
  description: string;
  author: string;
  date: string;
}

export class HeaderGenerator {
  public generate(info: HeaderInfo, languageId: string): string {
    const commentStyle = this.getCommentStyle(languageId);
    if (!commentStyle) {
      return "";
    }

    const lines = [
      `** =====================================================`,
      `** 'Description':'${info.description}',`,
      `** 'Author':'${info.author}',`,
      `** 'Date':${info.date}`,
      `** =====================================================`,
      `** 业务场景描述：`,
      `** ======================================================`,
      `** Date         Developer           Descriptions`,
      `** ======================================================`,
      `** ${info.date}     ${info.author.padEnd(18)}init TASK:`,
    ];

    return this.wrapComment(lines, commentStyle);
  }

  private getCommentStyle(
    languageId: string
  ): { start: string; end: string; linePrefix: string } | null {
    switch (languageId) {
      case "vue":
      case "html":
        return { start: "<!--", end: "-->", linePrefix: "" }; // Vue templates/HTML
      case "javascript":
      case "typescript":
      case "javascriptreact":
      case "typescriptreact":
        return { start: "/*", end: "*/", linePrefix: "" }; // JS/TS block comments
      default:
        return null;
    }
  }

  private wrapComment(
    lines: string[],
    style: { start: string; end: string; linePrefix: string }
  ): string {
    // The user example had no prefix on lines inside, just the borders.
    // Actually, looking at the user example:
    // <!--
    // ** =====================================================

    // So the lines themselves start with `** `.
    // I will just join them with newlines.

    const content = lines.join("\n");
    return `${style.start}\n${content}\n${style.end}\n`;
  }
}
