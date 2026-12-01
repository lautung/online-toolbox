import { execFile } from "node:child_process";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { afterEach, describe, expect, it } from "vitest";

const execFileAsync = promisify(execFile);
const probeScriptPath = fileURLToPath(
  new URL("../../scripts/probe-production.sh", import.meta.url)
);

type ProbeRouteHandler = (req: IncomingMessage, res: ServerResponse) => void;

async function startStubServer(handler: ProbeRouteHandler): Promise<{
  baseUrl: string;
  close: () => Promise<void>;
}> {
  const server = createServer(handler);
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Expected TCP server address");
  }
  return {
    baseUrl: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  };
}

describe("scripts/probe-production.sh", () => {
  const closers: Array<() => Promise<void>> = [];

  afterEach(async () => {
    while (closers.length > 0) {
      const close = closers.pop();
      if (close) await close();
    }
  });

  it("passes when /, /en, /api/stats/top, and unauthenticated POST /api/stats/events match contract", async () => {
    const observedEventOrigins: Array<string | undefined> = [];
    const server = await startStubServer((req, res) => {
      if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end('<!DOCTYPE html><html lang="zh-CN"><body>ok</body></html>');
        return;
      }
      if (req.method === "GET" && req.url === "/en") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end('<!DOCTYPE html><html lang="en"><body>ok</body></html>');
        return;
      }
      if (req.method === "GET" && req.url === "/api/stats/top") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ windowDays: 30, top: [{ slug: "base64", count: 1 }] }));
        return;
      }
      if (req.method === "POST" && req.url === "/api/stats/events") {
        observedEventOrigins.push(req.headers.origin);
        res.writeHead(403, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "origin_not_allowed" }));
        return;
      }
      res.writeHead(404);
      res.end("not found");
    });
    closers.push(server.close);

    const { stdout } = await execFileAsync("sh", [probeScriptPath, `${server.baseUrl}/`]);
    expect(observedEventOrigins).toEqual([undefined]);
    expect(stdout).toContain("GET / -> 200");
    expect(stdout).toContain("GET /en -> 200");
    expect(stdout).toContain("GET /api/stats/top -> 200");
    expect(stdout).toContain("POST /api/stats/events -> 403");
  });

  it("fails non-zero when /en returns 404 or POST /api/stats/events allows originless requests", async () => {
    const missingEn = await startStubServer((req, res) => {
      if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<html></html>");
        return;
      }
      if (req.method === "GET" && req.url === "/api/stats/top") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end('{"top":[]}');
        return;
      }
      if (req.method === "POST" && req.url === "/api/stats/events") {
        res.writeHead(403, { "Content-Type": "application/json" });
        res.end('{"error":"origin_not_allowed"}');
        return;
      }
      res.writeHead(404);
      res.end("missing");
    });
    closers.push(missingEn.close);

    await expect(execFileAsync("sh", [probeScriptPath, missingEn.baseUrl])).rejects.toThrow();

    const openWrite = await startStubServer((req, res) => {
      if (req.method === "GET" && (req.url === "/" || req.url === "/en")) {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<html></html>");
        return;
      }
      if (req.method === "GET" && req.url === "/api/stats/top") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end('{"top":[]}');
        return;
      }
      if (req.method === "POST" && req.url === "/api/stats/events") {
        res.writeHead(204);
        res.end();
        return;
      }
      res.writeHead(404);
      res.end();
    });
    closers.push(openWrite.close);

    await expect(execFileAsync("sh", [probeScriptPath, openWrite.baseUrl])).rejects.toThrow();
  });
});
