# How to Customize Cognito Hosted UI to Match Your Branding

## Quick Steps

### 1. Access Cognito Console

1. Go to **AWS Console** → **Cognito** → **User Pools**
2. Select your User Pool: `us-east-2_Cb4IW3we4`
3. Click on **App integration** tab
4. Scroll to **Hosted UI** section
5. Click **Edit**

### 2. Upload Logo

1. In the **Logo** section, click **Upload**
2. Upload your logo file (PNG, JPG, or SVG)
3. Recommended size: **200x200px** or **400x400px**
4. The logo will appear at the top of the Cognito login page

### 3. Set Brand Colors

1. **Primary Color**: Set to `#1976d2` (Material UI primary blue) or your brand color
2. **Background Color**: Set to `#ffffff` (white) or `#f5f5f5` (light gray)
3. **Text Color**: Set to `#212121` (dark gray) or `#000000` (black)

### 4. Customize Text Messages

1. **Sign-in message**: 
   - "Sign in to AWS Inventory Dashboard"
   - Or: "Welcome to AWS Inventory Dashboard"

2. **Help text** (optional):
   - "Use your corporate credentials to access your AWS resource inventory"

### 5. Upload Custom CSS (Advanced)

For complete control, you can upload custom CSS:

1. Create a CSS file with your custom styles
2. In Cognito → Hosted UI → **Custom CSS**
3. Upload or paste your CSS
4. See example CSS below

### Example Custom CSS

```css
/* AWS Inventory Dashboard - Cognito Customization */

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
  text-align: center;
}

.textField-customizable {
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  padding: 12px 16px;
  font-size: 16px;
  margin-bottom: 16px;
}

.textField-customizable:focus {
  border-color: #1976d2;
  outline: none;
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.2);
}

.button-customizable {
  background-color: #1976d2 !important;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  text-transform: none;
  transition: background-color 0.3s ease;
  width: 100%;
  margin-top: 16px;
}

.button-customizable:hover {
  background-color: #1565c0 !important;
}

.formSection-customizable {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin: 0 auto;
}

.label-customizable {
  font-weight: 500;
  color: #424242;
  margin-bottom: 8px;
}

.errorMessage-customizable {
  color: #d32f2f;
  background-color: #ffebee;
  border-radius: 4px;
  padding: 12px;
  margin-bottom: 16px;
}
```

### 6. Save and Test

1. Click **Save changes**
2. Wait for changes to propagate (usually 1-2 minutes)
3. Test by visiting your login URL
4. The Cognito Hosted UI should now match your branding

## Alternative: Auto-Redirect with Branded Loading

If you prefer to keep the current flow but make it smoother, the code has been updated to:

1. Show your branded login page
2. When user clicks "Sign In with SSO", show a branded loading screen
3. Auto-redirect to Cognito (which you can now customize)

This way:
- Users see your branding first
- Smooth transition to Cognito
- Cognito login page matches your brand (after customization)

## Benefits of Customizing Cognito Hosted UI

✅ **Single branded experience** - Users see consistent branding
✅ **Less code to maintain** - Cognito handles OAuth complexity
✅ **Better security** - Cognito manages tokens securely
✅ **Professional appearance** - Matches your brand identity
✅ **Easy to update** - Change branding in Cognito console

## Next Steps

1. **Customize Cognito Hosted UI** using the steps above
2. **Test the flow** - Visit your app and verify the branding
3. **Fine-tune** - Adjust colors, logo, and CSS as needed

The frontend code has been updated to show a branded loading screen during redirect, making the transition smoother.

