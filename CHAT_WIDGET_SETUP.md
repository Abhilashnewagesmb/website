# Chat Widget & Lead Collection Setup

## How to Enable Lead Collection

Your website now has a chat widget that collects visitor information (name, email, message). Follow these steps to start receiving leads:

### Step 1: Create a Formspree Account
1. Go to [formspree.io](https://formspree.io)
2. Sign up with your email
3. Create a new form
4. Copy the Form ID

### Step 2: Update the ChatWidget
1. Open `src/components/ChatWidget.tsx`
2. Find this line (around line 26):
   ```javascript
   const response = await fetch('https://formspree.io/f/xyzqwert', {
   ```
3. Replace `xyzqwert` with your actual Formspree Form ID

### Step 3: Deploy and Start Collecting Leads
- Push the changes to GitHub: `git add . && git commit -m "Add chat widget for lead collection" && git push`
- Deploy to Vercel/Netlify
- The chat button (💬) will appear in the bottom-right corner
- All submissions will go to your Formspree inbox

## Alternative Services

If you prefer a different service:

### Using EmailJS
1. Go to [emailjs.com](https://emailjs.com)
2. Set up a free account
3. Create a service and email template
4. Update the ChatWidget to use EmailJS instead:

```javascript
import emailjs from '@emailjs/browser';

// In handleSubmit:
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData, 'YOUR_PUBLIC_KEY')
```

### Using a Custom API
If you have your own backend, update the fetch URL to your API endpoint:
```javascript
const response = await fetch('/api/leads', {
  method: 'POST',
  body: JSON.stringify(formData),
})
```

## Features

✅ Fixed chat button in bottom-right corner
✅ Beautiful modal popup with form
✅ Collects: Name, Email, Message
✅ Success confirmation message
✅ Mobile responsive
✅ Purple and pink theme matching your site
✅ Loading states for better UX

## Testing Locally

1. Click the chat button (💬) in the bottom-right
2. Fill in the form
3. Click "Send Message"
4. On Formspree, you'll see the submission in your inbox

## Customization

You can customize the chat widget by editing `src/components/ChatWidget.tsx`:
- Change the emoji: Line 41 (💬)
- Change the header text: Line 60
- Modify form fields
- Update colors and styling

---

**Need help?** Check [formspree.io/docs](https://formspree.io/docs) for setup instructions.
