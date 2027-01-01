/** Names and addresses of the two MCP servers. The server cards and the running servers both read them here. */
const SITE_URL = 'https://jkfertilizers.com';

export const MCP_SERVERS = {
  catalog: {
    name: 'com.jkfertilizers/catalog',
    title: 'J K Fertilizers catalog',
    version: '1.0.0',
    description: 'Search organic fertilizers and granules, read specifications and prepare a quote request.',
    url: `${SITE_URL}/mcp`,
  },
  docs: {
    name: 'com.jkfertilizers/docs',
    title: 'J K Fertilizers documentation',
    version: '1.0.0',
    description: 'Search and read J K Fertilizers articles, product pages and API documentation.',
    url: `${SITE_URL}/mcp/docs`,
  },
};
