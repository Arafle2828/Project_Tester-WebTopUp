# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it by:

1. **DO NOT** create a public GitHub issue
2. Send an email to [your-email@domain.com] with:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

We will respond within 48 hours and work with you to address the issue.

## Security Best Practices

### For Deployment:
- Always use HTTPS in production
- Set strong JWT secrets
- Use environment variables for sensitive data
- Enable database SSL connections
- Implement proper CORS configuration
- Regular security updates for dependencies

### For Development:
- Never commit `.env` files
- Use `.env.example` templates
- Rotate API keys regularly
- Implement proper input validation
- Use parameterized queries (GORM handles this)

## Known Security Considerations

- JWT tokens don't have built-in expiration by default - implement token refresh
- Rate limiting is configured for basic protection
- Admin endpoints require JWT authentication
- Database uses UUID primary keys to prevent enumeration attacks

Thank you for helping keep this project secure!