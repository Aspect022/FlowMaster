# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-09

### Added
- **Multi-Agent Orchestration**: Implementation of CEO, Product Manager, Designer, Frontend Engineer, Backend Engineer, QA, Critic, and Improver agents.
- **Frontend UI**: Next.js 16.0 web application with React 19.2 and Tailwind CSS 4.1.9.
- **Backend API**: FastAPI framework for handling agent workflows and LLM integration.
- **Workflow Simulation**: Real-time visual representation of agent collaboration and thinking processes.
- **Artifact Generation**: Automatic creation of PRDs, wireframes, frontend code, backend code, and test cases.
- **Memory System**: ChromaDB integration for vector storage and retrieval.
- **Interactive Wireframes**: Dynamic rendering of generated UI designs.
- **Voice & Image Input**: Support for multimodal user inputs (Whisper API & Gemini Vision).

### Changed
- Refactored agent communication to support hierarchical delegation.
- Optimized extensive LLM prompt chains for better context retention.
- Improved error handling in API endpoints.

### Fixed
- Addressed deployment configuration issues for Vercel.
- Resolved type inconsistencies in frontend components.

## [0.1.0] - 2025-10-15

### Added
- Initial proof of concept.
- Basic LLM integration with Google Gemini.
- Simple chat interface for idea submission.
