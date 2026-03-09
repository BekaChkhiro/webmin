# @ai-cms-builder/ai-engine

Claude API integration and prompt management for site generation.

## Features

- Claude API client with streaming support
- Rate limiting and error handling
- Token usage tracking
- Prompt templates for site generation
- Model selection logic (Haiku vs Sonnet)

## Usage

```ts
import { ClaudeClient, generateSite } from '@ai-cms-builder/ai-engine';

const client = new ClaudeClient(apiKey);
const result = await generateSite(client, userPrompt);
```
