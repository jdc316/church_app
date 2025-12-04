
const PCO_API_BASE = 'https://api.planningcenteronline.com';

export class PCOClient {
    private static async getHeaders() {
        // In a real app, we would get the stored OAuth token.
        // For now, we might use a Personal Access Token stored in Supabase or Env for testing.
        // Or if using OAuth, we get the token from the session.

        // Placeholder:
        return {
            'Authorization': `Bearer ${process.env.EXPO_PUBLIC_PCO_TOKEN || ''}`,
            'Content-Type': 'application/json',
        };
    }

    static async get(endpoint: string, params: Record<string, string> = {}) {
        const headers = await this.getHeaders();
        const url = new URL(`${PCO_API_BASE}${endpoint}`);
        Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

        const response = await fetch(url.toString(), { headers });
        if (!response.ok) {
            if (response.status === 429) {
                // Handle rate limit
                const retryAfter = response.headers.get('Retry-After');
                console.warn(`Rate limited. Retry after ${retryAfter}s`);
                throw new Error('Rate limited');
            }
            throw new Error(`PCO API Error: ${response.statusText}`);
        }
        return response.json();
    }
}
