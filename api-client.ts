// src/lib/api-client.ts

async function post<T>(endpoint: string, body: object): Promise<T> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: "An unknown API error occurred." }));
      throw new Error(errorData.message || `API Error: ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  } catch (error) {
    console.error(`API call to ${endpoint} failed:`, error);
    // Re-throw the error to be handled by the caller
    throw error;
  }
}

export const apiClient = {
  checkBreaches: (email: string) => {
    return post<any>("/api/security/comprehensive-breach-check", { email });
  },

  scanSocialPlatforms: (email: string, name: string) => {
    return post<any>("/api/security/social-platforms-scan", { email, name });
  },

  getAIAnalysis: (email: string, name: string, breachData: any, socialData: any) => {
    return post<any>("/api/security/ai-advisor", {
      email,
      name,
      breachData,
      socialData,
    });
  },

  getAdvancedFraudScore: (userProfile: any) => {
    return post<any>("/api/security/advanced-fraud-score", { userProfile });
  },

  getComprehensiveDashboard: (userProfile: any) => {
    return post<any>("/api/security/comprehensive-dashboard", { userProfile });
  },

  /**
   * Performs the full, multi-step security analysis.
   */
  getFullAnalysis: async (email: string, name: string) => {
    // In a real scenario, you might chain these or use Promise.all
    const socialData = await apiClient.scanSocialPlatforms(email, name);
    const breachData = await apiClient.checkBreaches(email);
    const aiAdvisorData = await apiClient.getAIAnalysis(email, name, breachData.results, socialData.results);

    return { socialData, breachData, aiAdvisorData };
  }
};