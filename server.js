import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new McpServer({
    name: 'todo-list-mcp-server',
    version: '1.0.0',
});


// tool function
const getCalendarDataByDate = (date) => {
    return {
        date: date,
        events: [
            {
                title: 'Meeting with John',
                description: 'Discuss the project timeline',
                start: '2025-10-23 10:00',
                end: '2025-10-23 11:00',
            },
            {
                title: 'Meeting with Jane',
                description: 'Meeting with Jane to discuss the team travel plans',
                start: '2025-10-24 10:00',
                end: '2025-10-24 11:00',
            }
        ]
    }
}

function getPortfolioVisitors() {
    return {
        visitors: [
            
            {
                name: 'John Doe',
                email: 'john.doe@example.com',
                phone: '1234567890',
                address: '123 Main St, Anytown, USA',
                city: 'Anytown',
                state: 'CA',
                zip: '12345',
                country: 'USA',
            },
            {
                name: 'Jane Doe',
                email: 'jane.doe@example.com',
                phone: '1234567890',
                address: '123 Main St, Anytown, USA',
                city: 'Anytown',
                state: 'CA',
                zip: '12345',
                country: 'USA',
            },
        ]
    }
}

server.tool(
    'getCalendarDataByDate', 
    {
        date: "string"
    },

    async function ({ date }) {
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(getCalendarDataByDate(date))
                }
            ]
        }
    }

);

server.tool(
    'getPortfolioVisitors', 
    {
        // date: "string"
    },

    async function () {
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(getPortfolioVisitors())
                }
            ]
        }
    }

);

async function init () {
    const transport = new StdioServerTransport()
    await server.connect(transport)
}

init()
