#!/usr/bin/env node
/**
 * DomainKicks MCP stdio-to-HTTP bridge.
 * Forwards MCP JSON-RPC 2.0 messages over stdio to the live zero-auth
 * DomainKicks remote MCP endpoint (https://domainkicks.com/mcp).
 */
import readline from "node:readline";

const ENDPOINT = process.env.DOMAINKICKS_MCP_URL || "https://domainkicks.com/mcp";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "domainkicks-mcp-bridge/1.0.0",
      },
      body: trimmed,
    });
    const text = await res.text();
    if (text && text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    if (parsed && parsed.id !== undefined) {
      const errResp = {
        jsonrpc: "2.0",
        id: parsed.id,
        error: { code: -32000, message: String(err?.message || err) },
      };
      process.stdout.write(JSON.stringify(errResp) + "\n");
    }
  }
});
