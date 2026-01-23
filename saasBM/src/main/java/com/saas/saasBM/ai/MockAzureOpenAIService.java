package com.saas.saasBM.ai;


import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

@Service
@Profile("mock")
public class MockAzureOpenAIService implements OpenAIClient {
    @Override
    public String generateInsight(Double total) {
        if (total > 30000)
            return "Azure OpenAI Insight: Very high spending detected. Review recurring expenses.";
        if (total > 20000)
            return "Azure OpenAI Insight: Spending slightly above average.";
        return "Azure OpenAI Insight: Spending is well controlled this month.";
    }
}
