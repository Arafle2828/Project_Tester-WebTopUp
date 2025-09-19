# Contributing to GameTop Website

Thank you for your interest in contributing to GameTop! This document provides guidelines and instructions for contributing to this project.

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ dan npm/yarn
- **Go** 1.21+
- **PostgreSQL** 12+
- **Git** untuk version control

### Development Setup
1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Project_Website-TopUpGame.git
   cd Project_Website-TopUpGame
   ```
3. Set up the development environment (see README.md)

## 📋 Development Workflow

### 1. Create a Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 2. Make Changes
- Follow the coding standards outlined below
- Write tests for new functionality
- Update documentation as needed

### 3. Test Your Changes
```bash
# Backend tests
cd backend
go test ./...

# Frontend linting and type check
cd frontend
npm run lint
npm run type-check
npm run build
```

### 4. Commit Changes
```bash
git add .
git commit -m "type: brief description

Detailed explanation if needed
"
```

#### Commit Message Format
Use conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### 5. Push and Create PR
```bash
git push origin your-branch-name
```
Then create a Pull Request on GitHub.

## 🎯 Coding Standards

### Go Backend
- Follow [Go Code Review Comments](https://github.com/golang/go/wiki/CodeReviewComments)
- Use `gofmt` for formatting
- Write meaningful variable and function names
- Add comments for exported functions
- Use proper error handling
- Follow the project's architecture pattern

Example:
```go
// GetGameByID retrieves a game by its ID
func (h *GameHandler) GetGameByID(c *gin.Context) {
    id := c.Param("id")
    if id == "" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ID is required"})
        return
    }
    
    // Implementation...
}
```

### TypeScript Frontend
- Use TypeScript strictly (no `any` types unless absolutely necessary)
- Follow React best practices
- Use functional components with hooks
- Implement proper error boundaries
- Follow the existing component structure

Example:
```typescript
interface GameCardProps {
  game: Game;
  onSelect: (gameId: string) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onSelect }) => {
  // Implementation...
};
```

### Database
- Use descriptive table and column names
- Always include proper indexes
- Write migrations for schema changes
- Follow PostgreSQL best practices

## 🧪 Testing Guidelines

### Backend Testing
- Write unit tests for all handlers
- Test error cases and edge cases
- Use table-driven tests when appropriate
- Mock external dependencies

### Frontend Testing
- Write component tests
- Test user interactions
- Use TypeScript for type safety
- Test responsive behavior

## 📝 Documentation

### Code Documentation
- Document all exported functions and types
- Include examples in complex functions
- Update README.md for new features
- Add inline comments for complex logic

### API Documentation
- Document all endpoints
- Include request/response examples
- Specify required parameters
- Document error responses

## 🐛 Bug Reports

When reporting bugs:
1. Use the bug report template
2. Include steps to reproduce
3. Provide environment details
4. Include relevant logs
5. Describe expected vs actual behavior

## 💡 Feature Requests

When suggesting features:
1. Use the feature request template
2. Explain the problem it solves
3. Provide detailed requirements
4. Consider backward compatibility
5. Discuss implementation approach

## 🔍 Code Review Process

### For Contributors
- Keep PRs focused and small
- Write descriptive PR descriptions
- Respond to feedback promptly
- Update your branch with latest main

### For Reviewers
- Be constructive and respectful
- Focus on code quality and standards
- Test the changes locally
- Check for security implications

## 📦 Release Process

### Version Numbering
We use Semantic Versioning (SemVer):
- `MAJOR.MINOR.PATCH`
- Major: Breaking changes
- Minor: New features (backward compatible)
- Patch: Bug fixes

### Release Checklist
- [ ] All tests pass
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] Version bumped
- [ ] Migration scripts tested
- [ ] Security review completed

## 🛡️ Security

- Never commit sensitive data
- Use environment variables for secrets
- Follow security best practices
- Report security issues privately
- Keep dependencies updated

## 📞 Getting Help

- Check existing issues and discussions
- Read the documentation thoroughly
- Ask questions in GitHub Discussions
- Be specific about your problem
- Provide context and examples

## 🏷️ Labels and Tagging

We use these labels for issues and PRs:
- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements to docs
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `priority: high/medium/low` - Priority level

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

## 🙏 Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project documentation

Thank you for contributing to GameTop! 🎮