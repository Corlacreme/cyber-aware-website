// Test script to validate LLM connection and environment variables
import { llmService } from './src/lib/chatbot/llm-config';

async function testLLMConnection() {
  console.log('🧪 Testing LLM Service Connection...');
  
  try {
    // Test basic connection
    console.log('1. Testing LLM service connection...');
    const isConnected = await llmService.testConnection();
    console.log(`   Connection test: ${isConnected ? '✅ SUCCESS' : '❌ FAILED'}`);
    
    if (!isConnected) {
      console.log('❌ LLM service connection failed. Check your API key and network connection.');
      return;
    }
    
    // Test configuration
    console.log('2. Checking LLM configuration...');
    const config = llmService.getConfig();
    console.log('   Configuration loaded successfully');
    console.log(`   Model: ${config.model}`);
    console.log(`   Max Tokens: ${config.maxTokens}`);
    console.log(`   Temperature: ${config.temperature}`);
    console.log(`   Timeout: ${config.timeout}ms`);
    
    // Test a simple generation
    console.log('3. Testing text generation...');
    const testPrompt = 'Test connection - respond with "OK"';
    const result = await llmService.generateText(testPrompt, {
      maxTokens: 10,
      temperature: 0
    });
    
    console.log('   Text generation test: ✅ SUCCESS');
    console.log(`   Response: "${result}"`);
    
    console.log('\n🎉 All LLM tests passed successfully!');
    
  } catch (error) {
    console.error('❌ LLM test failed:', error);
    console.error('Error details:', {
      name: error instanceof Error ? error.name : 'Unknown',
      message: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined
    });
  }
}

// Test environment variables
function checkEnvironmentVariables() {
  console.log('🔍 Checking Environment Variables...');
  
  const requiredVars = [
    'OPENROUTER_API_KEY',
    'OPEN_ROUTER_MODEL'
  ];
  
  const optionalVars = [
    'HIBP_API_KEY',
    'DEHASHED_API_KEY',
    'DEHASHED_EMAIL',
    'LEAKCHECK_API_KEY',
    'SNUSBASE_API_KEY',
    'INTELX_API_KEY'
  ];
  
  console.log('\n📋 Required Variables:');
  for (const varName of requiredVars) {
    const value = process.env[varName];
    const status = value ? '✅' : '❌';
    console.log(`   ${status} ${varName}: ${value ? 'Set' : 'Missing'}`);
  }
  
  console.log('\n📋 Optional Variables (for breach databases):');
  for (const varName of optionalVars) {
    const value = process.env[varName];
    const status = value ? '✅' : '⚠️';
    console.log(`   ${status} ${varName}: ${value ? 'Set' : 'Missing (will skip this database)'}`);
  }
}

// Run tests
async function runTests() {
  console.log('🚀 Starting LLM and Environment Validation...\n');
  
  checkEnvironmentVariables();
  console.log('\n' + '='.repeat(50) + '\n');
  await testLLMConnection();
}

// Execute if run directly
if (require.main === module) {
  runTests();
}

export { testLLMConnection, checkEnvironmentVariables };