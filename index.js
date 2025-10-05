import express from "express";
import { randomUUID } from "node:crypto";
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js"
import { z } from "zod";


const app = express();
app.use(express.json());

const transports = {};

app.post('/mcp', async (req, res) => {
  // Verification de la presence d'un session ID dans les headers
  const sessionId = req.headers['mcp-session-id'];
  let transport;

  if (sessionId && transports[sessionId]) {
    // Reutilisation d'une session existante
    transport = transports[sessionId];
  } else if (!sessionId && isInitializeRequest(req.body)) {
    // Creation d'une nouvelle session
    transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: () => randomUUID(),
      onsessioninitialized: (sessionId) => {
        // Enregistrement du transport associe a la session
        transports[sessionId] = transport;
      },
    });

    // Nettoyage du transport a la fermeture de la session
    transport.onclose = () => {
      if (transport.sessionId) {
        delete transports[transport.sessionId];
      }
    };
    const server = new McpServer({
      name: "serveur-http-basique",
      version: "1.0.0"
    });

    server.registerTool("somme",
      {
        title: "Sommation",
        description: "Fait la somme de deux nombres",
        inputSchema: { a: z.number(), b: z.number() }
      },
      async ({ a, b }) => ({
        content: [{ type: "text", text: String(a + b) }]
      })
    );

    // Connexion du serveur MCP au transport HTTP
    await server.connect(transport);
  } else {
    res.status(400).json({
      jsonrpc: '2.0',
      error: {
        code: -32000,
        message: 'Requéte invalide: session ID manquante ou invalide',
      },
      id: null,
    });
    return;
  }

  // Gestion de la requete via le transport
  await transport.handleRequest(req, res, req.body);
});

// Fonction pour gérer les requêtes GET et DELETE en fonction du session ID
const handleSessionRequest = async (req, res) => {
  const sessionId = req.headers['mcp-session-id'];
  if (!sessionId || !transports[sessionId]) {
    res.status(400).send('Invalid or missing session ID');
    return;
  }

  const transport = transports[sessionId];
  await transport.handleRequest(req, res);
};

// Handle GET requests for session status or information
app.get('/mcp', handleSessionRequest);

// Handle DELETE requests to close a session
app.delete('/mcp', handleSessionRequest);

app.listen(3004);