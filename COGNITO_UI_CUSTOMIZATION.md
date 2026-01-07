# Cognito Hosted UI Customization Guide

## Overview

You can customize the Cognito Hosted UI to match your AWS Inventory Dashboard branding, eliminating the need for two separate login screens.

## Option 1: Cognito UI Customization (Recommended)

Cognito allows you to customize the Hosted UI with your logo, colors, and CSS.

### Steps to Customize Cognito Hosted UI

1. **Go to AWS Console** → Cognito → User Pools → Your Pool (`us-east-2_Cb4IW3we4`)

2. **Navigate to App integration** → **Hosted UI** → **Edit**

3. **Customize UI Elements:**

   **a. Logo:**
   - Upload your logo (PNG, JPG, or SVG)
   - Recommended size: 200x200px
   - This will appear at the top of the login page

   **b. Colors:**
   - **Primary Color**: Set to match your brand (e.g., `#1976d2` for Material UI primary)
   - **Background Color**: Set to white or light gray
   - **Text Color**: Set to dark gray/black

   **c. CSS Customization:**
   - You can upload custom CSS to fully customize the appearance
   - See example CSS below

4. **Save Changes**

### Custom CSS Example

Create a file `cognito-custom.css`:

```css
/* Cognito Hosted UI Custom CSS */
body {
  font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.logo-customizable {
  max-width: 200px;
  margin: 0 auto 30px;
}

.headerTitle-customizable {
  font-size: 32px;
  font-weight: 600;
  color: #1976d2;
  margin-bottom: 10px;
}

.textField-customizable {
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  padding: 12px;
  font-size: 16px;
}

.button-customizable {
  background-color: #1976d2;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  text-transform: none;
  transition: background-color 0.3s;
}

.button-customizable:hover {
  background-color: #1565c0;
}

.formSection-customizable {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin: 0 auto;
}
```

**To apply:**
1. Go to Cognito → User Pool → App integration → Hosted UI
2. Scroll to **Custom CSS**
3. Upload or paste your CSS
4. Save

### Custom Text/Message

You can also customize the text shown on the login page:
- **Sign-in message**: "Sign in to AWS Inventory Dashboard"
- **Help text**: "Use your corporate credentials to access your AWS resource inventory"

## Option 2: Custom OAuth Flow (Advanced)

If you want complete control, you can implement a custom OAuth flow that keeps users on your domain.

### Implementation

This requires:
1. Custom login form on your domain
2. Direct OAuth token exchange
3. More complex error handling

**Pros:**
- Full control over UI/UX
- Single branded experience
- Can add additional features (password reset, etc.)

**Cons:**
- More complex to implement
- Need to handle all OAuth flows
- More maintenance

## Option 3: Auto-Redirect with Branded Loading (Current + Enhancement)

Keep the current flow but enhance the loading state to show branding while redirecting.

This is what we'll implement - a branded loading screen that auto-redirects to Cognito.

## Recommended Approach

**For your use case, I recommend:**

1. **Customize Cognito Hosted UI** (Option 1) - Easiest and most maintainable
   - Upload your logo
   - Set brand colors
   - Add custom CSS
   - Customize text messages

2. **Update frontend to auto-redirect** - Show branded loading screen, then redirect

This gives you:
- ✅ Single branded login experience
- ✅ Less code to maintain
- ✅ Cognito handles all OAuth complexity
- ✅ Better security (Cognito manages tokens)

Let me update the code to implement Option 3 with a better branded loading experience.

