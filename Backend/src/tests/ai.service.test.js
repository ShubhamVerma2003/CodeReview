const axios = require('axios');

async function testGenerateResponse() {
  const testCases = [
    { code: 'function sum() { return 1 + 1; }', expectError: false },
    { code: '', expectError: true },
    { code: null, expectError: true },
    { code: 'console.log("Hello World");', expectError: false },
  ];

  for (const testCase of testCases) {
    try {
      const response = await axios.post('http://localhost:3000/ai/get-response', {
        code: testCase.code,
      });
      if (testCase.expectError) {
        console.error(`Test failed for input: ${testCase.code}. Expected error but got success.`);
      } else {
        console.log(`Test passed for input: ${testCase.code}. Response:`, response.data);
      }
    } catch (error) {
      if (testCase.expectError) {
        console.log(`Test passed for input: ${testCase.code}. Caught expected error:`, error.response ? error.response.data : error.message);
      } else {
        console.error(`Test failed for input: ${testCase.code}. Unexpected error:`, error.response ? error.response.data : error.message);
      }
    }
  }
}

testGenerateResponse();
