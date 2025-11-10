// The ID of the Google Sheet where you want to save the data.
const SHEET_ID = "140LDNSPQdXLq3K29QN-cOF4N1yd1cRkQejP4QWD4uJs"; // <-- Your Sheet ID is set here

// Map form types from your Next.js API to your Google Sheet tab names.
const SHEET_MAP = {
  "ai-shield": "AI Shield Registrations",
  "program": "Program Registrations",
  "training": "Training Registrations",
  "contact": "Contact Form",
  "": "Undefined",
};

/**
 * This function is the entry point for the Web App.
 * It handles POST requests from your Next.js application.
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const formType = data.formType;

    if (!formType || !SHEET_MAP[formType]) {
      throw new Error(`Invalid or missing formType. Received: ${formType}`);
    }

    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheetName = SHEET_MAP[formType];
    
    let sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(sheetName);
    }

    // Get headers from the first row of the selected sheet
    const lastColumn = sheet.getLastColumn();
    const headers = lastColumn > 0 ? sheet.getRange(1, 1, 1, lastColumn).getValues()[0] : [];
    
    // If the sheet is empty, create headers from the incoming data keys
    if (headers.length === 0) {
      // Filter out the 'formType' key from the headers
      const newHeaders = Object.keys(data).filter(key => key !== 'formType');
      
      // Only write headers if there are any to write
      if (newHeaders.length > 0) {
        sheet.getRange(1, 1, 1, newHeaders.length).setValues([newHeaders]);
        // Re-fetch headers after setting them
        headers.push(...newHeaders);
      }
    }

    // Map data to the correct column based on headers
    const newRow = headers.map(header => data[header] || "");

    // Append the new row to the correct sheet
    sheet.appendRow(newRow);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success", message: "Registration successful" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Log the error for debugging in Google Apps Script Editor (View > Logs)
    Logger.log(error.toString());

    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: "Failed to process registration.", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}


/**
 * A test function to debug the doPost functionality from the editor.
 * It simulates a POST request for each form type.
 */
function testDoPost() {
  // Mock data for an "AI Shield" registration
  const mockAiShieldEvent = {
    postData: {
      contents: JSON.stringify({
        fullName: "Test User AI",
        email: "test.ai@example.com",
        company: "TestCorp",
        role: "Developer",
        formType: "ai-shield"
      })
    }
  };

  // Mock data for a "Program" registration
  const mockProgramEvent = {
    postData: {
      contents: JSON.stringify({
        fullName: "Test User Program",
        email: "test.program@example.com",
        phoneNumber: "123-456-7890",
        program: "Cybersecurity for Beginners",
        formType: "program"
      })
    }
  };
  
  // --- INSTRUCTIONS ---
  // To use this test, choose ONE of the mock events below and pass it to doPost.
  // Then run this `testDoPost` function from the Apps Script editor.

  const response = doPost(mockAiShieldEvent);
  // const response = doPost(mockProgramEvent);

  // Log the response to see the result in the execution logs
  Logger.log(response.getContent());
}