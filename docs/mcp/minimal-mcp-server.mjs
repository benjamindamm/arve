#!/usr/bin/env node
/**
 * Dependency-free MCP stdio server for client diagnostics.
 * One tool: ping -> pong. Use it to test whether a client exposes MCP tools at all.
 */
import {createInterface} from 'node:readline'

const serverInfo = {name: 'minimal-mcp-test', version: '1.0.0'}
const tools = [{
  name: 'ping',
  description: 'Returns pong. Diagnostic tool with no external dependencies.',
  inputSchema: {type: 'object', properties: {}},
}]

function send(message) {
  process.stdout.write(JSON.stringify(message) + '\n')
}
function result(id, value) {
  send({jsonrpc: '2.0', id, result: value})
}
function failure(id, code, message) {
  send({jsonrpc: '2.0', id, error: {code, message}})
}

const input = createInterface({input: process.stdin, crlfDelay: Infinity})
input.on('line', line => {
  if (!line.trim()) return
  let message
  try {
    message = JSON.parse(line)
  } catch {
    return
  }
  switch (message.method) {
    case 'initialize':
      result(message.id, {
        protocolVersion: message.params?.protocolVersion ?? '2025-06-18',
        capabilities: {tools: {}},
        serverInfo,
      })
      return
    case 'notifications/initialized':
      return
    case 'ping':
      result(message.id, {})
      return
    case 'tools/list':
      result(message.id, {tools})
      return
    case 'tools/call':
      if (message.params?.name === 'ping') result(message.id, {content: [{type: 'text', text: 'pong'}]})
      else failure(message.id, -32602, 'Unknown tool')
      return
    default:
      if (message.id !== undefined) failure(message.id, -32601, 'Method not found')
  }
})
