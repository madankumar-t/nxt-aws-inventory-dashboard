# Using Existing Cognito User Pool

## Overview

The AWS Inventory Dashboard backend is configured to use an **existing Cognito User Pool** instead of creating a new one. This allows you to:

- Use your organization's existing Cognito infrastructure
- Leverage existing SAML federation setup
- Maintain centralized user management
- Avoid domain conflicts

## Prerequisites

Before deploying, ensure you have:

1. **Existing Cognito User Pool** with:
   - User Pool ID (format: `us-east-1_XXXXXXXXX`)
   - App Client ID

2. **Cognito App Client Configuration**:
   - OAuth2 flows enabled (`code`, `implicit`)
   - Callback URLs configured:
     - `http://localhost:3000/auth/callback` (for local development)
     - `http://localhost:3000` (for local development)
     - Your production domain callback URL
   - Logout URLs configured
   - Allowed OAuth scopes: `email`, `openid`, `profile`

3. **SAML Identity Provider** (if using SAML SSO):
   - Already configured in your Cognito User Pool
   - Attribute mapping for `email` and `groups`

4. **Groups Attribute**:
   - Custom attribute `groups` configured in User Pool schema
   - Or using `cognito:groups` from SAML claims

## Deployment Parameters

When deploying with `sam deploy`, you'll need to provide:

```bash
sam deploy --guided
```

Required parameters:
- `ExistingCognitoUserPoolId`: Your existing User Pool ID (e.g., `us-east-1_XXXXXXXXX`)
- `ExistingCognitoClientId`: Your existing App Client ID
- `CognitoRegion`: AWS Region where your Cognito User Pool is located (default: `us-east-1`)
- `ExternalId`: External ID for AssumeRole (optional but recommended)
- `InventoryRoleName`: Role name for cross-account access (default: `InventoryReadRole`)

## Example Deployment

```bash
sam build
sam deploy --guided \
  --parameter-overrides \
    ExistingCognitoUserPoolId=us-east-1_XXXXXXXXX \
    ExistingCognitoClientId=your-client-id \
    CognitoRegion=us-east-1 \
    ExternalId=your-external-id \
    InventoryRoleName=InventoryReadRole
```

## Verifying Cognito Configuration

### 1. Check User Pool Settings

In AWS Console → Cognito → User Pools → Your Pool:

- **App client settings**:
  - ✅ OAuth 2.0 grant types: `Authorization code grant`, `Implicit grant`
  - ✅ Allowed OAuth scopes: `email`, `openid`, `profile`
  - ✅ Callback URLs include: `http://localhost:3000/auth/callback`
  - ✅ Sign-out URLs include: `http://localhost:3000`

### 2. Check SAML Configuration (if using SAML)

- ✅ SAML identity provider configured
- ✅ Attribute mapping:
  - `email` → SAML email claim
  - `groups` → SAML groups claim (or use `cognito:groups`)

### 3. Check User Pool Domain

- ✅ Hosted UI domain configured (if using Hosted UI)
- ✅ Domain name matches what you'll use in frontend

## Frontend Configuration

After deployment, update your frontend `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-api-id.execute-api.region.amazonaws.com/prod
NEXT_PUBLIC_COGNITO_USER_POOL_ID=us-east-1_XXXXXXXXX
NEXT_PUBLIC_COGNITO_CLIENT_ID=your-client-id
NEXT_PUBLIC_COGNITO_REGION=us-east-1
NEXT_PUBLIC_COGNITO_DOMAIN=your-cognito-domain
```

## Troubleshooting

### Error: "Domain already associated with another user pool"

**Solution**: This error occurs if the template tries to create a domain. The updated template no longer creates domains - it uses your existing domain configuration.

### Error: "User pool not found"

**Solution**: 
- Verify the User Pool ID is correct
- Ensure the `CognitoRegion` parameter matches the region where your User Pool exists
- Check that you have permissions to access the User Pool

### Error: "Invalid client ID"

**Solution**:
- Verify the Client ID is correct
- Ensure the App Client belongs to the specified User Pool
- Check that OAuth flows are enabled on the App Client

### Authorization fails

**Solution**:
- Verify the User Pool ARN in API Gateway authorizer matches your User Pool
- Check that the App Client has the correct callback URLs
- Ensure SAML provider is configured if using SAML SSO
- Verify groups attribute mapping is correct

## Security Best Practices

1. **External ID**: Always use an External ID for AssumeRole operations
2. **Least Privilege**: Ensure the App Client has minimal required permissions
3. **Callback URLs**: Only include trusted callback URLs
4. **HTTPS**: Use HTTPS for production callback URLs
5. **Token Expiration**: Configure appropriate token expiration times

## Migration from Created Pool

If you previously deployed with a created pool and want to switch to an existing pool:

1. **Note the outputs** from the previous deployment:
   - User Pool ID
   - Client ID
   - Domain (if needed)

2. **Update the template** (already done - uses existing pool)

3. **Deploy with existing pool parameters**:
   ```bash
   sam deploy --parameter-overrides \
     ExistingCognitoUserPoolId=<previous-pool-id> \
     ExistingCognitoClientId=<previous-client-id>
   ```

4. **Delete old stack** (if you want to remove the created resources):
   ```bash
   aws cloudformation delete-stack --stack-name <old-stack-name>
   ```

## Summary

✅ **No Cognito resources created** - uses existing infrastructure
✅ **No domain conflicts** - uses your existing domain
✅ **SAML support** - works with existing SAML providers
✅ **Centralized management** - leverages your organization's Cognito setup

The backend now integrates seamlessly with your existing Cognito infrastructure!

