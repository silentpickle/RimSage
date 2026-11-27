# RimSage

[![MCP Server](https://badge.mcpx.dev?type=server)](https://modelcontextprotocol.io/introduction) [![bun](https://img.shields.io/badge/Bun-%23000000.svg?style=flat&logo=bun)](https://bun.com/) [![ripgrep](https://img.shields.io/badge/ripgrep-%23000000.svg?style=flat&logo=rust)](https://github.com/BurntSushi/ripgrep)

An MCP server that provides RimWorld source code search and browsing capabilities.

## Available Tools

The server provides these tools:

- `search_source` - Search RimWorld source code
- `read_file` - Read specific files
- `list_directory` - List directory contents
- `search_defs` - Search through RimWorld Defs
- `get_def_details` - Get raw or merged RimWorld Def XML
- `read_csharp_symbol` - Read a C# type or method definition
- `get_source_provenance` - Check the imported game version and declared C# assembly SHA-256

## Quick Start

The easiest way to use RimSage is through the online service:

```
https://mcp.rimsage.com/mcp
```

You can find the integration methods for different Agent clients in the [wiki](https://github.com/realloon/RimSage/wiki).

## Self-Hosted

RimSage also supports stdio transport for local deployment.

1. Install dependencies

- [bun](https://bun.com/)
- [ripgrep](https://github.com/BurntSushi/ripgrep)

2. Clone the repository

```sh
git clone https://github.com/realloon/RimSage.git
```

3. Install package dependencies

```sh
bun install
```

4. Build index

```sh
bun run import:defs /path/to/your/rimworld/root/path
bun run import:csharp /path/to/decompiled/source/root/path /path/to/Assembly-CSharp.dll /path/to/Version.txt
bun run build
```

You'll need local RimWorld files and a decompiled C# project, which is allowed under the [RimWorld EULA](https://rimworldgame.com/eula).

Pass the assembly you used to produce the C# tree and its matching version
file. The one-argument C# import still works and reports unknown provenance.
Rebuild after imports. The checked-in server can be started from any working
directory using the absolute path to `src/stdio.ts`; local indexes live in
`dist`. Treat the XML as installed content before runtime mod patches. Use a
live game's definition lookup for loaded values.

5. Add this MCP server

You can find the integration methods for different Agent clients in the [wiki](https://github.com/realloon/RimSage/wiki).

Most Agent clients support `mcp.json` configuration:

```json
{
  "mcpServers": {
    "rimsage": {
      "command": "bun",
      "args": ["run", "/path/to/this/repo"]
    }
  }
}
```

**Replace** `/path/to/this/repo` with the actual path to this repository on your system.

## Development

```sh
bun run start # stdio
bun run start:http # Streamable HTTP
```
