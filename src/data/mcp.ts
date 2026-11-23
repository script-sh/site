import { origins } from './site'

export const mcpUrl = `${origins.mcp}/mcp`

export const claudeCodeCommand = `claude mcp add --transport http scriptsh ${mcpUrl} \\
  --header "Authorization: Bearer ssok_..."`

export const claudeDesktopConfig = `{
  "mcpServers": {
    "scriptsh": {
      "type": "http",
      "url": "${mcpUrl}",
      "headers": { "Authorization": "Bearer ssok_..." }
    }
  }
}`
