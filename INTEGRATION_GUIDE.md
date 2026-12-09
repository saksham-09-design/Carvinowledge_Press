# Single Google Sheet Setup for Contact Form Enquiries

Follow these 4 quick steps (no third-party tools, no backend, 100% free) to save every website enquiry directly into a single Google Sheet.

---

## Step 1: Create Your Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet (e.g., `Carvinowledge Website Enquiries`).
2. In **Row 1** (`A1:H1`), add these exact column headers:

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| Timestamp | Name | Email | Phone | Role | Services | Copies | Details |

---

## Step 2: Add the Google Apps Script
1. In your Google Sheet menu, click **Extensions → Apps Script**.
2. Delete any starter code and paste this script:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.role || '',
      data.services || '',
      data.copies || '',
      data.details || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

3. Click **Save** (Ctrl+S).

---

## Step 3: Deploy as a Web App
1. Click **Deploy → New deployment**.
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Set:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy**, authorize permissions when prompted (click *Advanced → Go to project* if Google asks to verify your own script), and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

---

## Step 4: Paste the URL into Your Website
Open `assets/js/main.js` and paste your copied URL inside `FORM_CONFIG`:

```javascript
const FORM_CONFIG = {
  googleSheetWebhookUrl: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec'
};
```

That's it! Every time someone submits the form on `contact.html` (whether hosted on GitHub Pages or anywhere else), a new row will appear instantly in your Google Sheet.
