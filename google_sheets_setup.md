# Google Sheets Integration Guide for Wear India

Follow these instructions to connect your Wear India checkout page to a Google Sheet. Once set up, any customer orders containing their shipping address and item details will be automatically inserted as new rows in your spreadsheet.

---

## Step 1: Create a Google Sheet
1. Open [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet.
2. Name your spreadsheet something like `Wear India Database`.
3. In the bottom-left corner of Google Sheets, double-click the sheet name (currently "Sheet1") and rename it to **`Orders`** (case-sensitive).
4. (Optional) Create a second sheet by clicking the `+` button in the bottom-left and name it **`Products`**. If you configure this sheet, you can manage your e-commerce catalog directly from the spreadsheet!

---

## Step 2: Open Google Apps Script
1. In the top menu bar of your Google Sheet, click on **Extensions** > **Apps Script**.
2. A new tab will open with a code editor containing a default `myFunction() {}` block. Delete everything in the editor.

---

## Step 3: Paste the Integration Script
Copy the entire code block below and paste it into the editor (rename the file from `Code.gs` or just overwrite the content):

```javascript
// ==========================================
// 🚀 WEAR INDIA GOOGLE SHEETS WEBHOOK
// ==========================================

// Handle GET requests (fetches the product catalog from the Google Sheet)
function doGet(e) {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName("Products");
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet("Products");
    // Create headers
    sheet.appendRow(["ID", "Title", "Price", "Old Price", "Category", "Image URL", "Badge", "Rating", "Reviews"]);
    
    // Pre-populate with default catalog
    var defaultProducts = [
      [1, "Banarasi Silk Saree", 2499, 4999, "women", "https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?auto=format&fit=crop&w=500&q=80", "bestseller", 4.8, 342],
      [2, "Designer Bridal Lehenga", 5999, 11999, "women", "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80", "sale", 4.9, 218],
      [3, "Embroidered Anarkali Suit", 1899, 3799, "women", "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=500&q=80", "new", 4.6, 89],
      [4, "Chanderi Cotton Saree", 1299, 2599, "women", "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=500&q=80", "", 4.5, 156],
      [5, "Royal Silk Kurta Set", 1999, 3999, "men", "https://images.unsplash.com/photo-1597983073493-88cd35fc93b0?auto=format&fit=crop&w=500&q=80", "bestseller", 4.7, 278],
      [6, "Printed Linen Shirt", 999, 1999, "men", "https://images.unsplash.com/photo-1596755094514-f87e32f85e23?auto=format&fit=crop&w=500&q=80", "sale", 4.4, 195],
      [7, "Nehru Jacket with Kurta", 2799, 5599, "men", "https://images.unsplash.com/photo-1593030103066-0093718e7d68?auto=format&fit=crop&w=500&q=80", "new", 4.6, 67],
      [8, "Cotton Chino Trousers", 899, 1799, "men", "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80", "", 4.3, 312],
      [9, "Kids Festive Lehenga", 1299, 2599, "kids", "https://images.unsplash.com/photo-1621447504064-884081c7e9db?auto=format&fit=crop&w=500&q=80", "bestseller", 4.8, 184],
      [10, "Boys Ethnic Sherwani", 1499, 2999, "kids", "https://images.unsplash.com/photo-1532054045558-8686d634db2b?auto=format&fit=crop&w=500&q=80", "new", 4.5, 92],
      [11, "Girls Pattu Pavadai", 999, 1999, "kids", "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=500&q=80", "sale", 4.4, 143],
      [12, "Traditional Mojaris", 799, 1599, "footwear", "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=500&q=80", "bestseller", 4.6, 267],
      [13, "Embroidered Kolhapuris", 1199, 2399, "footwear", "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=500&q=80", "new", 4.3, 78],
      [14, "Classic Juttis", 699, 1399, "footwear", "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80", "", 4.2, 201],
      [15, "Kundan Jewelry Set", 1499, 2999, "accessories", "https://images.unsplash.com/photo-1599643478514-4a820cbf311e?auto=format&fit=crop&w=500&q=80", "bestseller", 4.9, 356],
      [16, "Silk Dupatta Collection", 599, 1199, "accessories", "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=500&q=80", "sale", 4.5, 128],
      [17, "Oxidized Silver Earrings", 399, 799, "accessories", "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80", "new", 4.7, 214],
      [18, "Hand-Painted Clutch Bag", 899, 1799, "accessories", "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80", "", 4.4, 97]
    ];
    for (var i = 0; i < defaultProducts.length; i++) {
      sheet.appendRow(defaultProducts[i]);
    }
  }
  
  var rows = sheet.getDataRange().getValues();
  var products = [];
  
  for (var i = 1; i < rows.length; i++) {
    var row = rows[i];
    products.push({
      id: Number(row[0]),
      title: String(row[1]),
      price: Number(row[2]),
      oldPrice: Number(row[3]),
      category: String(row[4]),
      image: String(row[5]),
      badge: String(row[6]),
      rating: Number(row[7]),
      reviews: Number(row[8])
    });
  }
  
  return ContentService.createTextOutput(JSON.stringify(products))
                       .setMimeType(ContentService.MimeType.JSON);
}

// Handle POST requests (saves orders to sheet, or lets the Admin dashboard add a product to the sheet)
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Prevent concurrent write race conditions
  
  try {
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse(e.postData.contents);
    
    // OPTION A: Adding a product (from the Admin page)
    if (data.action === "addProduct") {
      var sheet = spreadsheet.getSheetByName("Products");
      if (!sheet) {
        sheet = spreadsheet.insertSheet("Products");
        sheet.appendRow(["ID", "Title", "Price", "Old Price", "Category", "Image URL", "Badge", "Rating", "Reviews"]);
      }
      var p = data.product;
      sheet.appendRow([p.id, p.title, p.price, p.oldPrice, p.category, p.image, p.badge, p.rating, p.reviews]);
      return ContentService.createTextOutput(JSON.stringify({ status: "success", message: "Product added!" }))
                           .setMimeType(ContentService.MimeType.JSON);
    }
    
    // OPTION B: Storing a customer order (from the Checkout form)
    var sheet = spreadsheet.getSheetByName("Orders");
    if (!sheet) {
      sheet = spreadsheet.insertSheet("Orders");
      sheet.appendRow([
        "Order ID", 
        "Date", 
        "Customer Name", 
        "Father Name (c/o)", 
        "House / Flat / Building Name", 
        "Street Name / Locality / Area", 
        "Nearby Landmark", 
        "City / District Name", 
        "State", 
        "6-Digit PIN Code", 
        "Contact Number", 
        "Ordered Items", 
        "Total Price (₹)"
      ]);
    }
    
    // Convert items array to a comma-separated readable string
    var itemsStr = "";
    if (data.items && Array.isArray(data.items)) {
      itemsStr = data.items.map(function(item) {
        return item.title + " (₹" + item.price + ")";
      }).join(", ");
    } else if (typeof data.items === "string") {
      itemsStr = data.items;
    }
    
    // Add row to the sheet
    sheet.appendRow([
      data.id || "",
      data.date || "",
      data.name || "",
      data.fatherName || "",
      data.house || "",
      data.street || "",
      data.landmark || "",
      data.city || "",
      data.state || "",
      data.pin || "",
      data.phone || "",
      itemsStr,
      data.total || 0
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
                         .setMimeType(ContentService.MimeType.JSON);
                         
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
                         .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

---

## Step 4: Deploy the Web App
In order for your website to access this Google Sheet, the script must be deployed as a public endpoint:
1. In the top-right corner of the Apps Script page, click the blue **Deploy** button and select **New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in the deployment details:
   - **Description**: `Wear India Web App`
   - **Execute as**: Select **`Me (your-email@gmail.com)`**
   - **Who has access**: Select **`Anyone`** *(Crucial: Do NOT select "Anyone with a Google Account" or "Only myself", otherwise the website requests will be rejected!)*
4. Click **Deploy**.
5. Google will ask you to authorize permissions for the script to access your spreadsheets. Click **Authorize access**, choose your Google Account, click **Advanced** (at the bottom), click **Go to Wear India Web App (unsafe)**, and click **Allow**.
6. Once authorization is complete, you will see a **Web app URL** (it will end in `/exec`). Click **Copy** to copy this URL.

---

## Step 5: Link the Web App URL to your Codebase
1. Open the [script.js](file:///c:/Users/ADMIN/Desktop/Wear%20India/script.js) file.
2. Near the top of the file (around line 25), look for this section:
   ```javascript
   // ==========================================
   // 🔥 PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
   const GOOGLE_APPS_SCRIPT_URL = ""; 
   // ==========================================
   ```
3. Paste your copied Web App URL inside the quotation marks:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/YOUR-DEPLOYED-URL-ID/exec";
   ```
4. Save the file.

---

## Step 6: Test the Integration!
1. Open your Wear India webpage in your browser.
2. Add a product to your cart (e.g. a Saree).
3. Go to your Cart, click **Proceed to Checkout**, fill out the address form completely, and click **Place Order (COD)**.
4. Open your Google Sheet. You will see a new tab named **`Orders`** created automatically, containing your order details mapped to the correct columns!
5. (Optional) Refresh the page. You will also see your **`Products`** tab created with the default product catalog, which you can now edit to update prices and items directly from Google Sheets!
