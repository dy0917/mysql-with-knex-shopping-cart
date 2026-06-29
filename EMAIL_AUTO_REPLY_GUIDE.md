# AI Email Auto-Reply Setup Guide

## Overview
This system automatically replies to incoming emails using Claude AI to generate intelligent, context-aware responses.

## Prerequisites
- Node.js v14+
- Gmail account (or another IMAP/SMTP email provider)
- Claude API key from Anthropic
- MySQL database

## Step 1: Install Dependencies
```bash
cd Api
npm install
```

## Step 2: Get Your Credentials

### Gmail Setup (Recommended)
1. Go to [Google Account Settings](https://myaccount.google.com/security)
2. Enable "2-Step Verification" if not already enabled
3. Generate an "App Password" for Gmail
4. Copy this password - use it as EMAIL_PASSWORD

### Claude API Key
1. Visit [Anthropic Console](https://console.anthropic.com)
2. Create an API key
3. Copy it for use in .env

## Step 3: Configure Environment Variables
Copy `.env.example` to `.env` in the Api folder:
```bash
cp .env.example .env
```

Fill in your values:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

## Step 4: Integrate into Express App
Edit `Api/src/index.js`:

```javascript
const emailRoute = require('./routes/emailRoute');
// ... other imports

// Add this after other routes
app.use('/api/email', emailRoute);

console.log('Email service routes available at /api/email');
```

## Step 5: Run the Server
```bash
npm run dev
```

## Step 6: Test the Service

### Via HTTP Request
```bash
curl -X POST http://localhost:3000/api/email/process
```

### Response Example
```json
{
  "success": true,
  "message": "Email processing completed",
  "result": {
    "processed": 2,
    "errors": 0,
    "total": 2
  }
}
```

## Optional: Set Up Automatic Processing
Add a cron job or scheduled task to run periodically:

```javascript
// In src/index.js
const cron = require('node-cron');
const { processEmails } = require('./services/emailService');

// Run every 5 minutes
cron.schedule('*/5 * * * *', async () => {
  console.log('Running scheduled email processing...');
  try {
    await processEmails();
  } catch (error) {
    console.error('Scheduled task error:', error);
  }
});
```

## Customization

### Change Reply Logic
Edit `Api/src/services/emailService.js` - the `generateAIReply` function:

```javascript
// Example: Add custom instructions
const message = await client.messages.create({
  model: "claude-opus-4-7",
  max_tokens: 1024,
  messages: [
    {
      role: "user",
      content: `You are a customer service representative. Generate a helpful reply...`
    }
  ]
});
```

### Filter Certain Emails
Add logic before sending replies:

```javascript
// Example: Only reply to specific senders
const whitelist = ['important@company.com'];
if (!whitelist.includes(email.from)) {
  console.log(`Skipping email from ${email.from}`);
  continue;
}
```

## Troubleshooting

### "Authentication failed" Error
- Verify EMAIL_USER and EMAIL_PASSWORD in .env
- If using Gmail, ensure you're using an App Password, not your regular password
- Ensure 2-Step Verification is enabled on Google account

### "Cannot find module 'imap-simple'"
- Run `npm install` again in Api folder

### No emails being processed
- Check IMAP_HOST and IMAP_PORT match your email provider
- Test IMAP connection manually using an email client
- Check inbox for unread emails

### Claude API errors
- Verify ANTHROPIC_API_KEY is correct
- Check Claude API quota/rate limits
- Ensure API key has required permissions

## Security Notes
⚠️ Never commit `.env` file to Git
- Use `.env.example` as template
- Store sensitive keys in environment variables or secure vaults
- Use app-specific passwords for email, not your main password
- Limit API key permissions to minimum needed

## Next Steps
- Store email history in MySQL for tracking
- Add email templates for different reply types
- Implement keyboard shortcuts for quick replies
- Add admin dashboard to view processed emails
- Set up email categorization and smart filtering
