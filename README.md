# Mastra Revalidator Bug Reproduction

This is a minimal reproduction of a bug where Mastra's bundler fails when trying to resolve `revalidator@https://github.com/facundoolano/revalidator/tarball/master` during the build process in a Yarn 4 monorepo setup.

## Expected vs Actual Behavior

**Expected:** `mastra build` should successfully bundle the Mastra application and install dependencies.

**Actual:** The build fails during the dependency installation phase with a Yarn resolution error indicating that the `revalidator` GitHub repository cannot be found.

## Environment

- **Node.js**: v22.22.0
- **Package Manager**: Yarn 4.11.0
- **Yarn Linker**: `node-modules` (configured in `.yarnrc.yml`)
- **OS**: Windows 10 (build 26200)
- **Mastra**: ^1.3.0
- **@mastra/core**: ^1.3.0
- **@mastra/loggers**: ^1.0.1

## Exact Steps to Reproduce

1. **Clone this repository:**
   ```bash
   git clone <repository-url>
   cd windows-bug
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   ```

3. **Navigate to the Mastra app:**
   ```bash
   cd apps/@agents/devstudio
   ```

4. **Run Mastra build:**
   ```bash
   npx mastra build
   ```

## Error Output

The build fails with the following error during the "Installing dependencies" stage:

```
[32mINFO[39m [2026-02-12 17:46:13.900 -0300] (Mastra CLI): [36mInstalling dependencies[39m
➤ YN0000: · Yarn 4.11.0
[32mINFO[39m [2026-02-12 17:46:14.055 -0300] (Mastra CLI): [36m➤ YN0000: · Yarn 4.11.0[39m
➤ YN0000: ┌ Resolution step
[32mINFO[39m [2026-02-12 17:46:14.061 -0300] (Mastra CLI): [36m➤ YN0000: ┌ Resolution step[39m
➤ YN0001: │ revalidator@https://github.com/facundoolano/revalidator/tarball/master: Failed listing refs
[32mINFO[39m [2026-02-12 17:46:15.388 -0300] (Mastra CLI): [36m➤ YN0001: │ revalidator@https://github.com/facundoolano/revalidator/tarball/master: Failed listing refs[39m
➤ YN0001: │   Repository URL: https://github.com/facundoolano/revalidator.git
➤ YN0001: │   Remote Error: Repository not found.
➤ YN0001: │   Fatal Error: repository 'https://github.com/facundoolano/revalidator.git/' not found
➤ YN0001: │   Exit Code: 128
➤ YN0000: └ Completed in 1s 328ms
[32mINFO[39m [2026-02-12 17:46:15.388 -0300] (Mastra CLI): [36m➤ YN0000: └ Completed in 1s 328ms[39m
➤ YN0000: · Failed with errors in 1s 334ms
[32mINFO[39m [2026-02-12 17:46:15.388 -0300] (Mastra CLI): [36m➤ YN0000: · Failed with errors in 1s 334ms[39m
[31mERROR[39m [2026-02-12 17:46:15.734 -0300] (Mastra CLI): [36mFailed during bundler bundle stage: Process exited with code 1[39m
    [35mdomain[39m: "DEPLOYER"
    [35mcategory[39m: "SYSTEM"
    [35mdetails[39m: {}
```

## Command That Triggers the Error

The error occurs when running:
```bash
npx mastra build
```

from the `apps/@agents/devstudio` directory.

## Repository Structure

This is a minimal Yarn 4 monorepo with the following structure:

```
.
├── package.json                    # Root package.json with Yarn 4 workspaces
├── .yarnrc.yml                     # Yarn 4 config with node-modules linker
├── apps/
│   └── @agents/
│       └── devstudio/
│           ├── package.json        # Mastra app package.json
│           └── src/
│               └── mastra/
│                   └── index.ts   # Minimal Mastra instance config
```

## What's Included

This minimal reproduction includes:

- **Minimal Mastra configuration** (`apps/@agents/devstudio/src/mastra/index.ts`):
  - Empty `agents` and `workflows` objects
  - `PinoLogger` configuration
  - Server config with CORS
  - Bundler config with external dependencies list

- **Yarn 4 workspace configuration** with `node-modules` linker

## Notes

- The bug occurs during Mastra's bundler stage when it attempts to install dependencies in a temporary directory
- The error is triggered by Yarn 4 trying to resolve `revalidator@https://github.com/facundoolano/revalidator/tarball/master`
- The repository `https://github.com/facundoolano/revalidator.git` appears to be unavailable or deleted
- This reproduction demonstrates the issue with minimal code - no business logic, only enough configuration to trigger the bug
- The issue occurs in Yarn 4 monorepo setups (tested with `nodeLinker: node-modules`)
