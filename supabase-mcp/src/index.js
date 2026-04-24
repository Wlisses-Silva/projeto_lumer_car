import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
dotenv.config();
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!supabaseUrl || !supabaseKey) {
    console.error("Erro: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY so obrigatrios no .env");
    process.exit(1);
}
const supabase = createClient(supabaseUrl, supabaseKey);
const server = new Server({
    name: "supabase-mcp-server",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
    },
});
// Listar ferramentas disponveis
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "supabase_list_tables",
                description: "Lista todas as tabelas do schema public do Supabase",
                inputSchema: {
                    type: "object",
                    properties: {},
                },
            },
            {
                name: "supabase_query",
                description: "Executa uma consulta SQL customizada no banco de dados",
                inputSchema: {
                    type: "object",
                    properties: {
                        sql: {
                            type: "string",
                            description: "O comando SQL a ser executado",
                        },
                    },
                    required: ["sql"],
                },
            },
        ],
    };
});
// Lgica de execuo das ferramentas
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        if (name === "supabase_list_tables") {
            const { data, error } = await supabase
                .from('pg_catalog.pg_tables')
                .select('tablename')
                .eq('schemaname', 'public');
            if (error)
                throw error;
            return {
                content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
            };
        }
        if (name === "supabase_query") {
            const sql = args?.sql;
            const { data, error } = await supabase.rpc('exec_sql', { sql_query: sql });
            // Nota: Para usar .rpc('exec_sql'), voc precisa criar essa function no Supabase.
            // Vou fornecer o SQL para isso no plano.
            if (error) {
                // Fallback simples caso a function RPC no exista (usando select genrico se possvel)
                return {
                    content: [{ type: "text", text: `Erro: Para rodar SQL puro, crie a function 'exec_sql'. Erro original: ${error.message}` }],
                    isError: true,
                };
            }
            return {
                content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
            };
        }
        throw new Error(`Ferramenta no encontrada: ${name}`);
    }
    catch (error) {
        return {
            content: [{ type: "text", text: `Erro: ${error.message}` }],
            isError: true,
        };
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Supabase MCP Server rodando...");
}
main().catch((error) => {
    console.error("Erro fatal no servidor:", error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map