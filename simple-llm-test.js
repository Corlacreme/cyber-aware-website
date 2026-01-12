// Simple test to verify LLM connection
import { llmService } from './src/lib/llm-config';

async function testLLM() {
  try {
    console.log('Testing LLM connection...');
    
    // Test with the model from environment
    const model = process.env.OPEN_ROUTER_MODEL || "google/gemma-3n-e2b-it:free";
    console.log(`Using model: ${model}`);
    
    const result = await llmService.generateText('Test connection', {
      model: model,
      maxTokens: 10,
      temperature: 0
    });
    
    console.log('✅ LLM test successful!');
    console.log('Response:', result);
    
  } catch (error) {
    console.error('❌ LLM test failed:', error.message);
  }
}

testLLM();