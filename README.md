# ARSENJAN222 Photo Editor — MCP server

This is a small stateless Streamable HTTP MCP server for the existing photo editor.

## Render settings
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/health`
- MCP endpoint: `/mcp`

After deployment, use the full MCP server URL:
`https://YOUR-RENDER-SERVICE.onrender.com/mcp`

The existing static photo editor remains at:
https://arsen-photo-editor.onrender.com

The MCP tools open the editor and explain its controls. They do not directly receive or modify photos from the user's device.
