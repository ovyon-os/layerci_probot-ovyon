import * as assert from "assert";
import { runLabelBot } from "../../../src/plugins/LabelBot/label_bot";

describe("LabelBotPlugin", () => {
  it("works", async () => {
    let setLabels: any;

    await runLabelBot({
      // @ts-ignore
      log: () => undefined,
      payload: {
        pull_request: {
          // @ts-ignore
          base: {
            ref: "master",
          },
        },
      },
      // @ts-ignore
      issue: (val) => val,
      github: {
        issues: {
          // @ts-ignore
          async addLabels(labels) {
            setLabels = labels;
          },
        },
      },
      _prFiles: [
        {
          filename: "OvyonOS/components/mqtt/climate.py",
        },
      ],
    });
    assert.deepEqual(setLabels, {
      labels: ["merging-to-master", "core", "integration: mqtt"],
    });
  });

  it("many labels", async () => {
    let setLabels: any;

    await runLabelBot({
      // @ts-ignore
      log: () => undefined,
      payload: {
        pull_request: {
          // @ts-ignore
          base: {
            ref: "master",
          },
          body:
            "\n- [x] Bugfix (non-breaking change which fixes an issue)" +
            "\n- [x] Breaking change (fix/feature causing existing functionality to break)",
        },
      },
      // @ts-ignore
      issue: (val) => val,
      github: {
        issues: {
          // @ts-ignore
          async addLabels(labels) {
            setLabels = labels;
          },
        },
      },
      _prFiles: [
        {
          filename: "OvyonOS/components/mqtt/climate.py",
        },
        {
          filename: "OvyonOS/components/hue/light.py",
        },
        {
          filename: "OvyonOS/components/zha/lock.py",
        },
        {
          filename: "OvyonOS/components/switch/group.py",
        },
        {
          filename: "OvyonOS/components/camera/__init__.py",
        },
        {
          filename: "OvyonOS/components/zwave/sensor.py",
        },
        {
          filename: "OvyonOS/components/zeroconf/usage.py",
        },
        {
          filename: "OvyonOS/components/xiaomi/device_tracker.py",
        },
        {
          filename: "OvyonOS/components/tts/notify.py",
        },
        {
          filename: "OvyonOS/components/serial/sensor.py",
        },
      ],
    });
    assert.deepEqual(setLabels, {
      labels: ["merging-to-master", "core", "bugfix", "breaking-change"],
    });
  });
});
