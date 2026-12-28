# Local MCP Connections

A visualisation of Model Context Protocol (MCP) connection flow diagrams demonstrating different communication patterns and security models for local MCP server implementations.

## 🎯 Overview

This project provides illustrations of various local MCP (Model Context Protocol) connection patterns, focusing on:

- **Stdio-based communication** to avoid requiring an MCP network listener
- **Network-based connectivity and optional discovery** for remote AI agents
- **Endpoint Security considerations** and best practices
- **Docker-based deployments** with different discovery patterns

## 📊 Diagram Sections

### 1. MCP Stdio External Resources Only
- **File**: `mcp-stdio-external-resource.svg`
- **Description**: Basic stdio communication flow with external resource access for MCP server processes
- **Key Highlights**: Local process-to-process MCP channel, no MCP listening port required, separate controls for server permissions and external access

### 2. MCP Stdio - Internal and External Resources
- **File**: `mcp-stdio-external-resource-withsec.svg`
- **Description**: Endpoint security considerations for stdio-based MCP communication
- **Key Highlights**: Endpoint monitoring, least-privilege execution and separate authorization for external API access

### 3. Discoverable MCP with External Resources
- **File**: `MCP-External-resource-discoverable.svg`
- **Description**: Network-discoverable docker-based MCP servers with HTTP transport
- **Key Highlights**: Optional network discovery, authorized external AI agent access, resource sharing

### 4. Docker MCP - Non-Discoverable
- **File**: `MCP-External-resource-non-discoverable.svg`
- **Description**: Docker-based MCP servers without automatic network discovery; actual reachability depends on network configuration
- **Key Highlights**: Explicit endpoint configuration, independently enforced ingress controls, separate outbound access

## 🚀 Getting Started

### View the Diagrams
1. Open `index.html` in any modern web browser
2. Use the navigation section to explore different connection patterns
3. Each diagram includes brief explanations and key points

### Features
- **Interactive Navigation**: Click any section to view specific diagrams
- **Mobile Responsive**: Optimised for desktop, tablet, and mobile devices

## 🔧 Technical Details

### MCP Communication Patterns

#### Stdio Transport
- **Transport**: The client launches a server subprocess and exchanges MCP messages over its standard input and output.
- **Network exposure**: The stdio channel does not require an MCP listening port. This can reduce network-facing attack surface compared with an exposed HTTP endpoint.
- **Isolation limits**: A separate process is not a sandbox. The server can still access files, credentials, local services or external APIs permitted by its runtime identity and configuration.
- **Use cases**: Local development and controlled local deployments; suitability for sensitive environments depends on the surrounding controls, not the transport alone.

#### Network Transport
- **Transport**: Streamable HTTP exposes an MCP endpoint; its reachability depends on binding, routing, port publication and ingress controls.
- **Discovery**: Automatic endpoint discovery is a deployment choice, not an access-control mechanism. An undiscoverable endpoint may still be reachable if its address is known.
- **Access**: Remote AI agents need authorization for protected endpoints and operations; network reachability alone grants neither.
- **Deployment**: Docker is one packaging option, not a guarantee of isolation or blocked ingress/egress.
- **Use cases**: Distributed systems, multi-agent environments.

### Security Considerations

The diagrams illustrate connectivity patterns, not a ranking of security or trust. Three independent boundaries apply to both local and remote MCP servers:

| Boundary | Purpose | Limitation |
| --- | --- | --- |
| Transport isolation | Limit exposure of the MCP communication channel. | Does not establish annotation trust, sandbox the server or restrict its other network activity. |
| Annotation trust | Determine whether server-provided claims about tool behaviour can inform client decisions. | Hints do not enforce behaviour or grant permissions. |
| Operation authorization | Determine whether the user and application have authorized the specific action, arguments and target. | A configured, reachable, authenticated or trusted server does not automatically authorize all its tools. |

#### Specification requirements and recommendations (2026-07-28)

- [Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#tool): clients MUST regard annotations from servers they do not trust as untrusted. Local installation, stdio, container deployment and successful authentication alone do not establish that trust. The specification does not prescribe a universal trust-establishment mechanism.
- [ToolAnnotations schema](https://modelcontextprotocol.io/specification/2026-07-28/schema#toolannotations): annotations are optional, advisory metadata, not guarantees. The defaults are `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false` and `openWorldHint: true`; the destructive and idempotent hints apply only when the read-only hint is false. Missing annotations therefore do not establish read-only or non-destructive behaviour. Even a trusted annotation is not authorization.
- [Security and Trust & Safety](https://modelcontextprotocol.io/specification/2026-07-28#security-and-trust-safety) describes explicit user consent for tool invocation and data access. The [Tools security considerations](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#security-considerations) require servers to enforce appropriate access controls and recommend that clients seek confirmation for sensitive operations (SHOULD). The specific interaction and approval mechanism is not mandated.
- [Transport authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization#protocol-requirements) is OPTIONAL in MCP. Where supported, HTTP implementations SHOULD follow the specified authorization flow; stdio implementations SHOULD obtain credentials from their environment instead. For Streamable HTTP, [endpoint security](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http#security-endpoint) also requires Origin validation (MUST) and recommends loopback binding for local servers and authentication (SHOULD). Transport authorization and downstream API permissions are separate from consent to a particular tool operation.

#### Optional client policy: conservative tool selection

The [25 December 2026 maintainer clarification (issue #3492)](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3492#issuecomment-8077998709) confirms the existing annotation trust requirement while leaving tool selection to the client. The following is a recommended local policy, not an additional MCP protocol requirement:

- Establish trust independently of self-reported annotations (for example, through administrator configuration, verified installation provenance and review of the server). Treat unknown trust as untrusted.
- For a read-only request, restrict the eligible tool set to operations independently known to be read-only and authorized for that request. Treat unknown behaviour as potentially state-changing or destructive. An untrusted `readOnlyHint: true` or `destructiveHint: false` cannot expand the eligible set or bypass review.
- Apply the same policy when retrieving a subset of tools or requiring the model to select a tool. If no eligible tool remains, do not force a call; ask for clarification or respond without tools, retaining authorization checks for any subsequent invocation.
- Before execution, enforce the applicable authorization and consent for the specific tool, arguments, resource and intended effect. Read-only operations can still expose sensitive data; trustworthy hints cannot replace this check.

These policies can be supported by allowlists, scoped credentials, least-privilege runtime identities, filesystem and network restrictions, and audit logs. They are deployment/client controls, not security guarantees provided by stdio or Docker.

#### Endpoint Detection and Response (EDR)
- Tuned EDR rules for MCP server process visibility
- Enhanced monitoring and control capabilities
- Real-time threat detection and response where configured; monitoring does not replace preventive access controls
- Check out [MCPSpy](https://github.com/DarkChariot/mcpspy)

#### API Security
- Authenticate the MCP server to downstream APIs using scoped credentials
- Enforce downstream resource permissions and restrict outbound access as appropriate
- Apply deployment-specific API security controls independently of tool annotations
- Check out [LiteLLM MCP Gateway](https://docs.litellm.ai/docs/mcp)

## 📁 Project Structure

```
local-mcp-servers/
├── index.html                          # Main interactive web page
├── README.md                           # This file
├── mcp-stdio-external-resource.svg     # Basic stdio diagram
├── mcp-stdio-external-resource-withsec.svg  # Security-enhanced stdio diagram
├── MCP-External-resource-discoverable.svg   # Network discoverable diagram
└── MCP-External-resource-non-discoverable.svg # Non-discoverable diagram
```

## 🎨 Design Features

- **Modern UI**: Glassmorphism effects and smooth animations
- **Responsive Design**: Works on various device sizes
- **Accessibility**: Semantic HTML and keyboard navigation
- **Performance**: Optimised SVG loading and rendering

## 🔗 Related Resources

- [Model Context Protocol (MCP) Documentation](https://modelcontextprotocol.io/)
- [MCP GitHub Repository](https://github.com/modelcontextprotocol)
- [MCP Specification (2026-07-28)](https://modelcontextprotocol.io/specification/2026-07-28)
- [MCP Security Best Practices](https://modelcontextprotocol.io/specification/draft/basic/security_best_practices)
- [Maintainer clarification on annotation trust and tool selection (25 December 2026)](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/3492#issuecomment-8077998709)

## 📄 License

This project is licensed under the CC0-1.0 license - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need assistance, please open an issue in this repository.

---

**Note**: This project provides educational and reference material for understanding local MCP connection patterns. Always follow security best practices when implementing local MCP servers in production environments.
