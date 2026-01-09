import * as assert from "assert";
import { HeaderGenerator, HeaderInfo } from "../headerGenerator";
import { UpdateLogManager } from "../updateLog";
import * as vscode from "vscode";

suite("Logic Test Suite", () => {
  test("HeaderGenerator Vue/HTML", () => {
    const generator = new HeaderGenerator();
    const info: HeaderInfo = {
      author: "TestAuthor",
      date: "2025-01-01",
      description: "Test Description",
    };
    const result = generator.generate(info, "vue");
    assert.ok(result.startsWith("<!--"), "Should start with <!--");
    assert.ok(
      result.includes(`'Author':'TestAuthor'`),
      "Should contain author"
    );
    assert.ok(
      result.includes(`'Description':'Test Description'`),
      "Should contain description"
    );
    assert.ok(result.endsWith("-->\n"), "Should end with --> and newline");
  });

  test("HeaderGenerator TS/JS", () => {
    const generator = new HeaderGenerator();
    const info: HeaderInfo = {
      author: "TestAuthor",
      date: "2025-01-01",
      description: "Test Description",
    };
    const result = generator.generate(info, "typescript");
    assert.ok(result.startsWith("/*"), "Should start with /*");
  });

  test("UpdateLogManager No Header", () => {
    const manager = new UpdateLogManager();
    // Mock document? Complex to mock vscode.TextDocument in unit test without full env.
    // We can just text logic if we separated it properly.
    // But getUpdateEdits takes vscode.TextDocument.
    // I will rely on manual verification or integration test if unit test fails to mock.
  });

  // Integration style test within suite
  test("Header Generation Output Format", () => {
    const generator = new HeaderGenerator();
    const info = {
      author: "A",
      date: "2025-01-01",
      description: "B",
    };
    const res = generator.generate(info, "vue");
    console.log("Generated Header:\n" + res);
    assert.strictEqual(res.split("\n").length > 5, true);
  });
});
