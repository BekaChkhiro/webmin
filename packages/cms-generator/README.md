# @ai-cms-builder/cms-generator

Generates Payload CMS schemas from AI-generated site structures.

## Features

- Parse site structure from AI responses
- Generate Payload collection configs dynamically
- Create field definitions based on content type
- Handle relationships between collections
- Generate seed data for new collections

## Usage

```ts
import { generateCMSSchema } from '@ai-cms-builder/cms-generator';

const schema = generateCMSSchema(aiResponse);
```
