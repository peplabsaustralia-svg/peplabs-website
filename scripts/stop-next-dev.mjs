import { execFileSync } from "node:child_process";
import { rmSync, existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const cwd = process.cwd();
const normalizedCwd = cwd.replace(/\\/g, "/").toLowerCase();
const currentPid = process.pid;
const parentPid = process.ppid;
const lockFilePath = path.join(cwd, ".next", "dev", "lock");

function listNodeProcesses() {
  if (process.platform === "win32") {
    const output = execFileSync(
      "powershell",
      [
        "-NoProfile",
        "-Command",
        "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine } | Select-Object ProcessId, CommandLine | ConvertTo-Json -Compress",
      ],
      { encoding: "utf8" },
    ).trim();

    if (!output) {
      return [];
    }

    const parsed = JSON.parse(output);
    return Array.isArray(parsed) ? parsed : [parsed];
  }

  const output = execFileSync("ps", ["-ax", "-o", "pid=,command="], { encoding: "utf8" });

  return output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(\d+)\s+(.*)$/);
      if (!match) {
        return null;
      }

      return {
        ProcessId: Number(match[1]),
        CommandLine: match[2],
      };
    })
    .filter(Boolean);
}

function isMatchingNextDevProcess(processInfo) {
  const commandLine = String(processInfo.CommandLine ?? "");
  const normalizedCommand = commandLine.replace(/\\/g, "/").toLowerCase();

  return (
    processInfo.ProcessId !== currentPid &&
    processInfo.ProcessId !== parentPid &&
    normalizedCommand.includes(normalizedCwd) &&
    normalizedCommand.includes("next") &&
    normalizedCommand.includes("dev")
  );
}

function stopProcess(pid) {
  if (process.platform === "win32") {
    try {
      execFileSync("taskkill", ["/PID", String(pid), "/F", "/T"], { stdio: "ignore" });
      return true;
    } catch {
      return false;
    }
  }

  try {
    process.kill(pid, "SIGTERM");
    return true;
  } catch {
    return false;
  }
}

const matchingProcesses = listNodeProcesses().filter(isMatchingNextDevProcess);
let stoppedCount = 0;

for (const processInfo of matchingProcesses) {
  if (stopProcess(processInfo.ProcessId)) {
    stoppedCount += 1;
  }
}

if (existsSync(lockFilePath)) {
  rmSync(lockFilePath, { force: true });
}

if (matchingProcesses.length > 0) {
  console.log(`Stopped ${stoppedCount} CardSurvive Next dev process${stoppedCount === 1 ? "" : "es"}.`);
} else {
  console.log("No CardSurvive Next dev processes were running.");
}

if (existsSync(path.dirname(lockFilePath))) {
  console.log("Cleared the local Next dev lock if it existed.");
}
