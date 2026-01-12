# Contributing to CyberAware Website

Thank you for considering contributing to CyberAware! We welcome contributions that improve the project, enhance security features, and expand educational content.

## 🤝 Code of Conduct
Please follow our [Code of Conduct](CODE_OF_CONDUCT.md) to ensure a respectful and inclusive environment for all contributors.

## 🚀 Development Workflow

### Prerequisites
- **Node.js** ≥ 22 (LTS recommended)
- **Git** for version control
- **npm** ≥ 9, **yarn** ≥ 1.22, or **pnpm** ≥ 9

### Getting Started
1. **Fork** the repository and clone your fork:
   ```bash
   git clone https://github.com/your-username/cyber-aware-website.git
   cd cyber-aware-website
   ```

2. **Install dependencies**:
   ```bash
   npm install   # or yarn / pnpm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file with the required variables (see README.md for details).

4. **Verify setup**:
   ```bash
   npm run lint        # Check code quality
   npm run typecheck   # Verify TypeScript
   npm run dev         # Start development server
   ```

### Development Process
1. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make changes** and ensure:
   - Code passes `npm run lint`
   - Tests pass: `npm test`
   - App builds: `npm run build`
   - Performance tests pass: `npm run perf:benchmark`

3. **Commit changes** with clear messages:
   ```bash
   git commit -m "feat: add amazing feature"
   ```

4. **Push to your fork**:
   ```bash
   git push origin feature/amazing-feature
   ```

5. **Open a Pull Request** on GitHub with:
   - Clear description of changes
   - Screenshots for UI changes
   - Test coverage information
   - Performance impact assessment (if applicable)

### Code Quality Requirements
- **TypeScript**: All new code must be type-safe
- **Testing**: Minimum 80% test coverage, 85% for security components
- **Performance**: No performance regressions without justification
- **Accessibility**: WCAG 2.1 AA compliance for all UI changes
- **Security**: Follow security best practices for all code

## 📝 Commit Conventions

We use [Conventional Commits](https://www.conventionalcommits.org/) for automated changelog generation:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code formatting (no functional changes)
- `refactor:` Code restructuring without functional changes
- `test:` Test additions or modifications
- `chore:` Maintenance tasks, dependency updates
- `perf:` Performance improvements
- `ci:` CI/CD configuration changes

### Examples
```bash
git commit -m "feat: add AI-powered threat detection"
git commit -m "fix: resolve XSS vulnerability in user input"
git commit -m "docs: update API documentation"
git commit -m "perf: optimize news aggregation performance"
```

## 🧪 Testing Guidelines

### Test Structure
- **Unit Tests**: `test/lib/` - Utility functions and services
- **Integration Tests**: `test/api/` - API endpoints and data flows
- **Component Tests**: `test/app/` - React components and hooks
- **E2E Tests**: `e2e/` - Full user workflows

### Running Tests
```bash
# Run all tests with coverage
npm test

# Run specific test suites
npm test -- test/api/
npm test -- test/app/

# Run E2E tests
npx playwright test

# Run performance tests
npm run perf:benchmark
```

### Test Requirements
- All new features must include tests
- Security-critical code requires 90%+ test coverage
- Performance-sensitive code requires benchmarking
- Accessibility features must be tested with screen readers

## 🎨 Code Style & Formatting

### ESLint & Prettier
- **Auto-formatting**: Enabled on save in VS Code
- **Linting**: `npm run lint` must pass
- **Type checking**: `npm run typecheck` must pass

### TypeScript Guidelines
- Use strict mode and strictNullChecks
- Prefer interfaces over types for object shapes
- Use enums for finite sets of values
- Implement proper error handling with try/catch

### React Best Practices
- Use functional components with hooks
- Implement proper state management
- Optimize renders with memoization when needed
- Follow accessibility guidelines (ARIA labels, keyboard navigation)

### Security Considerations
- Validate all user inputs with Zod schemas
- Sanitize data before rendering
- Use HTTPS for all external API calls
- Implement proper error handling without exposing sensitive information

## 🎯 Feature Development

### Before Starting
1. **Check existing issues** - Avoid duplicate work
2. **Discuss complex features** - Create an issue for discussion
3. **Plan security implications** - Consider privacy and data protection

### Implementation Checklist
- [ ] Code follows TypeScript and React best practices
- [ ] All new functionality is tested
- [ ] Performance impact is assessed
- [ ] Accessibility is considered
- [ ] Security implications are addressed
- [ ] Documentation is updated
- [ ] Screenshots are provided for UI changes

### Security Features
When implementing security-related features:
- Follow OWASP guidelines
- Implement proper input validation
- Use secure coding practices
- Consider privacy implications
- Test with security tools

## 📚 Documentation

### When to Update Documentation
- New features or API endpoints
- Breaking changes to existing APIs
- Configuration changes
- Performance optimizations
- Security updates

### Documentation Standards
- Use clear, concise language
- Include code examples where appropriate
- Update API documentation for all endpoints
- Add performance benchmarks for significant changes

## 🚀 Deployment & CI/CD

### GitHub Actions
Our CI/CD pipeline includes:
- **Linting and type checking**
- **Unit and integration tests**
- **E2E testing**
- **Performance benchmarking**
- **Security scanning**
- **Build verification**

### Deployment Process
1. **Pull Request Review**: Code review by maintainers
2. **Automated Testing**: All CI checks must pass
3. **Security Review**: Security-critical changes require additional review
4. **Merge**: Squash and merge to main branch
5. **Deployment**: Automatic deployment to staging/production

## 🐛 Bug Reports & Feature Requests

### Bug Reports
Include the following information:
- **Environment**: OS, browser, Node.js version
- **Steps to reproduce**: Detailed reproduction steps
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Error messages**: Console logs and stack traces
- **Screenshots**: Visual evidence when applicable

### Feature Requests
- **Use case**: Why this feature is needed
- **User impact**: Who benefits and how
- **Alternatives**: Existing solutions if any
- **Implementation ideas**: Suggestions for implementation

## 🤔 Questions & Support

### Getting Help
- **Documentation**: Check existing docs first
- **Issues**: Search for existing discussions
- **Discussions**: Ask questions in GitHub Discussions
- **Pull Requests**: For code-specific questions

### Communication
- Be respectful and constructive in all interactions
- Provide clear, actionable feedback
- Help maintain a positive, inclusive community

## 📈 Performance Guidelines

### Performance Requirements
- **Bundle size**: Monitor bundle size increases
- **Load time**: No significant impact on page load times
- **Memory usage**: Avoid memory leaks
- **CPU usage**: Optimize for performance-critical paths

### Performance Testing
```bash
# Run performance benchmarks
npm run perf:benchmark

# Monitor performance over time
npm run perf:monitor

# Generate performance reports
npm run perf:report
```

## 🔒 Security Guidelines

### Security Best Practices
- **Input validation**: Validate all user inputs
- **Output encoding**: Prevent XSS attacks
- **Error handling**: Don't expose sensitive information
- **Dependencies**: Keep dependencies updated
- **API security**: Implement proper authentication and authorization

### Security Review Process
- Security-critical changes require additional review
- Consider privacy implications of new features
- Test with security scanning tools
- Document security considerations in PR descriptions

## 🎉 Recognition

We recognize and appreciate all contributions:
- **Contributors**: Listed in project documentation
- **Security reports**: Acknowledged with permission
- **Major contributions**: Featured in release notes

Thank you for contributing to CyberAware! 🚀