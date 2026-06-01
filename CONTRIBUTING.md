# Contributing to منصتي 2 (Manassety 2)

Thank you for contributing to **منصتي 2 (Manassety 2)**! We are building a high-scale, modern educational ecosystem for the Egyptian school curriculum.

To keep the codebase healthy, organized, and maintainable, please adhere to the following development rules and standards.

---

## 🌿 Git Branching Strategy

We follow a robust Git-Flow inspired branching structure to ensure safe deployment and clean history:

- **`main`**: Production branch. Must always be stable. Direct commits are strictly prohibited. Updates arrive only via Pull Requests (PRs) from `develop`.
- **`develop`**: Integration branch. The staging ground for all features and fixes.
- **`feature/*`**: Feature branches. Created from `develop` for specific new features (e.g. `feature/auth-refresh-token`). Once completed and tested, they are merged back into `develop` via PRs.
- **`hotfix/*`**: Urgent production patches. Branched directly from `main` and merged back into both `main` and `develop` after validation.

### Workflow Example:
1. Pull the latest from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Create a feature branch:
   ```bash
   git checkout -b feature/jwt-authentication
   ```
3. Commit your changes, run local checks, and push your feature:
   ```bash
   git push origin feature/jwt-authentication
   ```
4. Create a Pull Request (PR) into `develop`.

---

## 📝 Commit Message Guidelines

We enforce the **Conventional Commits** specification. This ensures highly readable logs and allows automated changelog generators to parse commits effortlessly.

### Commit Format:
```text
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Allowed Types (`<type>`):
* **`feat`**: A new feature (e.g., `feat(auth): implement refresh token rotation`)
* **`fix`**: A bug fix (e.g., `fix(users): resolve query index sorting latency`)
* **`docs`**: Documentation changes only (e.g., `docs(readme): update Docker build instructions`)
* **`style`**: Changes that do not affect the meaning of the code (formatting, semi-colons, etc.)
* **`refactor`**: Code changes that neither fix a bug nor add a feature (e.g., structural optimization)
* **`perf`**: A code change that improves performance
* **`test`**: Adding missing tests or correcting existing tests
* **`build`**: Changes that affect the build system or external dependencies (e.g., npm, pubspec)
* **`ci`**: Changes to our CI/CD configuration files and scripts (e.g., GitHub Actions workflow)
* **`chore`**: Other changes that don't modify `src` or `test` files (e.g., `.gitignore`, config updates)

### Example Commits:
- `feat(db): establish postgresql prisma schema mapping for grades and stages`
- `fix(auth): correct token validation expiry window`
- `docs(db): generate entity relationship diagram for modular docs`
- `chore: initialize root docker compose configuration`

---

## 🛠️ Local Development & Standards
- Keep your changes cohesive and small. Commit often with clear messages.
- Always use Docker to run databases locally (`docker compose up -d`).
- Always run linters and code formatters prior to pushing:
  - **NestJS**: `npm run lint` and `npm run format`
  - **Flutter**: `flutter format .` and `flutter analyze`
- Do not check in `.env` files or secrets. Use `.env.example` templates for documenting configurations.
