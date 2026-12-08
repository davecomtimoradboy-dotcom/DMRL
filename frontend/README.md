# DAVCOM React Frontend

The existing React + Vite application is being organized under this directory as part of the Laravel/React restructuring.

## Responsibilities
- Render the public DAVCOM website and responsive navigation.
- Present approved company information, services, projects, and contact details.
- Submit contact enquiries to the Laravel API.
- Provide a protected admin interface for managing website content.

## Integration
- Configure the API origin using a Vite environment variable such as `VITE_API_BASE_URL`.
- Use the shared Axios client for all backend requests.
- Keep public endpoints read-only; admin operations must require authenticated authorization.
- Do not put secrets in Vite variables: frontend variables are public at build time.

## UI requirements
- Industrial cinematic black/charcoal and gold visual system.
- Strong responsive layouts, clear typography, accessible forms, and real content.
- Motion should enhance hierarchy, not delay access to content.
- Respect reduced-motion preferences and provide keyboard focus states.
- Use verified company imagery and information only.
