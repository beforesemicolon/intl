# Release notes

## 0.5.1

- Refresh the tested runtime dependency resolutions to Web Component 1.22.0 and FormatJS Intl DurationFormat 0.13.3, including updated browser bundles.
- Refresh development tooling and lockfile security overrides merged since 0.5.0, including the minimatch, parse5, semver, and ws remediation in #164.
- Regenerate the version-specific agent reference and examples for 0.5.1.
- Improve navigation links in the public AI documentation.
- Keep public APIs, entry points, and declared runtime dependency ranges unchanged.

## 0.5.0

- Ship a dedicated offline agent skill, API reference, and runnable examples at `skills/beforesemicolon-intl/SKILL.md`.
- Add version-specific agent references in `ai/index.json`, including the exact package specifiers and tested browser setup.
- Keep the same runtime entry points and Web Component dependency range as 0.4.1.
- No new runtime dependencies. The AI reference does not enter either JavaScript bundle.
- Clarify explicit component subpath registration and replace the stale locale callback example.
