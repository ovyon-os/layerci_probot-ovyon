import * as assert from "assert";
import {
  ParsedGitHubIssueOrPR,
  extractTasks,
  extractPullRequestURLLinks,
  extractIssuesOrPullRequestMarkdownLinks,
} from "../../src/util/text_parser";

describe("ParsedGitHubIssueOrPR", () => {
  it("parses pull request link", () => {
    const result = new ParsedGitHubIssueOrPR(
      "ovyon",
      "ovyon.io",
      10120
    );
    assert.equal(result.owner, "ovyon");
    assert.equal(result.repo, "ovyon.io");
    assert.equal(result.number, 10120);
  });
});

describe("extractPullRequestURLLinks", () => {
  it("finds pull request links", () => {
    const result = extractPullRequestURLLinks(
      `
Hello, this is a new PR to add X.

Docs PR: https://github.com/ovyon/ovyon.io/pull/10120

And frontend PR:
https://github.com/ovyon/ovyon-polymer/pull/512
    `
    );
    assert.equal(result.length, 2);

    const linkDocs = result[0];
    assert.equal(linkDocs.owner, "ovyon");
    assert.equal(linkDocs.repo, "ovyon.io");
    assert.equal(linkDocs.number, 10120);

    const linkPolymer = result[1];
    assert.equal(linkPolymer.owner, "ovyon");
    assert.equal(linkPolymer.repo, "ovyon-polymer");
    assert.equal(linkPolymer.number, 512);
  });
});

describe("extractIssuesOrPullRequestMarkdownLinks", () => {
  it("finds pull request links", () => {
    const result = extractIssuesOrPullRequestMarkdownLinks(
      `
      ## Description:
      This bumps the version of PyRMVtransport to v0.2.8 and adds a config flow for RMV transport. The sensors can now also be shown on the map.

      **Pull request with documentation for [ovyon.io](https://github.com/ovyon/ovyon.io) (if applicable):** ovyon/ovyon.io#10052
          `
    );
    assert.equal(result.length, 1);

    const linkDocs = result[0];
    assert.equal(linkDocs.owner, "ovyon");
    assert.equal(linkDocs.repo, "ovyon.io");
    assert.equal(linkDocs.number, 10052);
  });
});

describe("extractTasks", () => {
  const body = `
    ## Type of change:

    - [ ] Bugfix
    - [ x] Dependecy upgrade
    - [x] New feature
    - [x ] New integration

    ## Checklist

    - [x] The code change is tested and works locally.

  `;
  it("Find tasks", () => {
    const result = extractTasks(body);
    assert.equal(result.length, 5);

    const firstTask = result[0];
    assert.equal(firstTask.checked, false);
    assert.equal(firstTask.description, "Bugfix");
  });
  it("Find completed tasks", () => {
    const result = extractTasks(body).filter((task) => {
      return task.checked;
    });
    assert.equal(result.length, 4);

    const firstTask = result[0];
    assert.equal(firstTask.checked, true);
    assert.equal(firstTask.description, "Dependecy upgrade");
  });
  it("Check that 'The code change is tested and works locally.' is completed", () => {
    const result = extractTasks(body)
      .filter((task) => {
        return task.checked;
      })
      .map((task) => task.description);

    assert.equal(
      result.includes("The code change is tested and works locally."),
      true
    );
  });
});
