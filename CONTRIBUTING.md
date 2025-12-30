# Contributing to InfinityAI

First off, thank you for considering contributing to InfinityAI! 🎉 It's people like you that make InfinityAI such a great tool.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Community](#community)

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 20.x or higher
- **Python** 3.11 or higher (for backend development)
- **pnpm** (recommended) or npm
- **Git** for version control

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/SoloPrenturner.git
   cd SoloPrenturner
   ```
3. Add the upstream repository as a remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/SoloPrenturner.git
   ```

## Development Setup

### Frontend Setup

```bash
# Navigate to frontend directory
cd Frontend

# Install dependencies
npm install
# or with pnpm
pnpm install

# Copy environment template
cp .env.example .env.local

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup (Optional)

```bash
# Navigate to backend directory
cd Backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r ../requirements.txt

# Create environment file
cp .env.example .env

# Start backend server
python main.py
```

The backend will be available at `http://localhost:8000`

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates.

When creating a bug report, include:

- **Clear title** describing the issue
- **Steps to reproduce** the behavior
- **Expected behavior** vs actual behavior
- **Screenshots** if applicable
- **Environment details** (OS, browser, Node version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- Use a **clear and descriptive title**
- Provide a **detailed description** of the suggested enhancement
- Explain **why this enhancement would be useful**
- List any **alternative solutions** you've considered

### Your First Code Contribution

Unsure where to begin? Look for issues labeled:

- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `documentation` - Documentation improvements

### Areas for Contribution

- 🐛 **Bug fixes** - Help us squash bugs
- ✨ **New features** - Add new agent roles, UI components
- 🎨 **UI/UX improvements** - Make the interface even better
- 📝 **Documentation** - Improve docs, add examples
- 🧪 **Testing** - Increase test coverage
- 🌐 **Internationalization** - Add translations
- ⚡ **Performance** - Optimize code and reduce load times

## Pull Request Process

1. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

2. **Make your changes** following our style guidelines

3. **Test your changes**:
   ```bash
   # Frontend
   cd Frontend
   npm run lint
   npm run build
   
   # Backend
   cd Backend
   python -m pytest
   ```

4. **Commit your changes** with a clear message:
   ```bash
   git commit -m "feat: add new feature description"
   # or
   git commit -m "fix: resolve issue with component"
   ```

   We follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation only
   - `style:` - Code style (formatting, semicolons, etc.)
   - `refactor:` - Code refactoring
   - `test:` - Adding tests
   - `chore:` - Maintenance tasks

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request** from your fork to our `main` branch

### PR Requirements

- [ ] Code follows the project's style guidelines
- [ ] Self-review of the code has been performed
- [ ] Code is properly commented where necessary
- [ ] Documentation has been updated if needed
- [ ] No new warnings are introduced
- [ ] Tests have been added for new functionality

## Style Guidelines

### Frontend (TypeScript/React)

- Follow the [Airbnb React/TypeScript Style Guide](https://github.com/airbnb/javascript)
- Use functional components with hooks
- Use TypeScript for type safety
- Use meaningful variable and function names
- Component files should use PascalCase: `MyComponent.tsx`
- Utility files should use camelCase: `myUtility.ts`

```typescript
// Good
const handleUserSubmit = async (data: UserFormData): Promise<void> => {
  // Implementation
};

// Avoid
const submit = async (d: any) => {
  // Implementation
};
```

### Backend (Python)

- Follow [PEP 8](https://www.python.org/dev/peps/pep-0008/) style guide
- Use type hints for function parameters and returns
- Use docstrings for functions and classes
- Use meaningful variable names

```python
# Good
def process_user_request(request: UserRequest) -> WorkflowResponse:
    """Process a user request and return the workflow response."""
    pass

# Avoid
def process(r):
    pass
```

### Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests when relevant

## Community

- **GitHub Issues** - For bugs and feature requests
- **GitHub Discussions** - For questions and general discussion
- **Discord** - [Coming Soon]

## Recognition

Contributors will be recognized in:

- The project's README
- Release notes when their changes are included
- Our contributors page

---

Thank you for contributing to InfinityAI! 🚀

**Made with ❤️ by the InfinityAI Community**
