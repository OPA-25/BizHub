package com.saas.saasBM.ai;



import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

@Service
@Profile("mock")
public class MockAzureLanguageService implements LanguageAIClient {
    @Override
    public String classifyExpense(String text) {
        text = text.toLowerCase();
        if (text.contains("uber") || text.contains("ola")) return "Transport";
        if (text.contains("rent")) return "Rent";
        if (text.contains("electric") || text.contains("bill")) return "Utilities";
        if (text.contains("food") || text.contains("swiggy")) return "Food";
        return "Others";
    }
}

