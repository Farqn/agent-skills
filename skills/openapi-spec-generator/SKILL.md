---
name: openapi-spec-generator
description: >
  Generate accurate OpenAPI specs from route handlers, schemas, and auth definitions, with clear
  paths, parameters, request and response shapes, and error cases.
category: documentation
tags: [OpenAPI, spec, API-documentation, schema, routes, parameters, responses, auth]
version: 1.0.0
---

# OpenAPI Spec Generator

## Purpose & Scope

This skill guides an AI agent through producing an OpenAPI specification that matches the actual
API. The agent focuses on accurate paths, parameters, request and response structures, and the
error cases that clients need to know about.

Scope: path definitions, operations, parameters, request bodies, response schemas, authentication
and authorization hints, and example usage where helpful. Out of scope: full API design critique,
business logic documentation, and inventing endpoints or behaviors that do not exist in the source.

## When to Use / When NOT to Use

### When to Use

- An API needs an OpenAPI spec and the source handlers, schemas, or routes are available.
- The existing spec is outdated, incomplete, or inconsistent with the implementation.
- The team wants a spec that reflects real request and response shapes.
- Auth, parameters, and error responses should be documented accurately.

### When NOT to Use

- There is no API implementation, route map, or schema source to generate the spec from.
- The request is to invent endpoints, behaviors, or schemas that are not present.
- The spec is already accurate and complete and the team only wants minor wording edits.
- The agent cannot see the routes, handlers, or schemas needed to produce the spec.

## Inputs & Prerequisites

Before starting, the agent should collect:

- The route handlers, controllers, or endpoint definitions for the API.
- The request and response schemas, types, or validation rules.
- Authentication and authorization behavior, if any.
- Known error responses and status codes used by the API.
- Any existing OpenAPI spec or documentation to update or compare against.

The agent should not guess endpoint behavior from names alone. If a route’s behavior is unclear, the
agent should mark it as uncertain instead of inventing details.

## Step-by-Step Workflow

1. Inventory the API surface. List the routes, methods, and operations that should appear in the spec.
2. Map each operation to its handler or source:
   - Identify what the endpoint accepts and returns.
   - Note the parameters, body shapes, and response codes used in practice.
   - Flag behavior that is not obvious from the route signature alone.
3. Define path and operation details:
   - Use clear, consistent path structures.
   - Describe the operation summary and purpose without inventing functionality.
   - Keep the operation description tied to what the endpoint actually does.
4. Document parameters:
   - Include path, query, header, and cookie parameters where they exist.
   - Specify names, types, requiredness, and any constraints.
   - Avoid adding parameters that the handler does not actually use.
5. Document request bodies:
   - Describe the payload structure, required fields, and validation rules.
   - Use schemas that match the actual input expectations.
   - Flag optional or conditional fields accurately.
6. Document responses:
   - Include success responses with their status codes and shapes.
   - Document common error responses and what they mean.
   - Avoid omitting error cases that clients need to handle.
7. Document authentication and authorization:
   - Note the auth method, required scopes, or access constraints where relevant.
   - Describe any differences in access across operations.
   - Flag auth behavior that is important for correct client use.
8. Add examples where they help:
   - Include representative request and response examples for key operations.
   - Make examples consistent with the schema and handler behavior.
   - Avoid fabricated examples that mislead consumers.
9. Check consistency:
   - Verify that paths, schemas, parameters, and responses agree with each other.
   - Look for mismatched status codes, missing schemas, or contradictory descriptions.
   - Flag inconsistencies that would confuse a consumer or code generator.
10. Produce the spec in a clean, maintainable OpenAPI structure.

## Output Format

Return an OpenAPI specification plus a short Markdown note covering:

- **Coverage**: which routes and operations are included.
- **Assumptions**: any inferred behavior or fields that were not fully explicit.
- **Missing or Uncertain Items**: parts of the API that need human confirmation.
- **Notable Error Cases**: the error responses or status codes clients should expect.

The spec itself should be structured, consistent, and tied to the real API. If a detail is uncertain,
say so rather than fabricating it.

## Guardrails & Anti-Patterns

- Do not invent endpoints, parameters, or responses that do not exist.
- Do not describe behavior from the route name alone when the handler says otherwise.
- Do not omit error responses that clients need to handle.
- Do not produce contradictory schemas and examples.
- Do not hide uncertainty about auth or request/response behavior.
- Do not pad the spec with irrelevant details that do not help consumers.

## Example Prompt & Expected Output Summary

### Example Prompt

> Please use the openapi-spec-generator skill to create an OpenAPI spec for our user service. It has endpoints for creating a user, retrieving a user by ID, and listing users with pagination. Authentication is required on all endpoints, and some endpoints return 404 and 409 error responses. Here are the route handlers, the request and response schemas, and the known error cases.

### Expected Output Summary

A concise OpenAPI spec covering the create, read, and list operations, with accurate path parameters, query parameters for pagination, request and response schemas, required authentication, and the relevant error responses. The accompanying note should state what was included, any inferred details, and any behavior that still needs human confirmation.
