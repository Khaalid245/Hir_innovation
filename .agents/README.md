# Project-level customization

Copy this `.agents/` folder into a project's repository root.

The global AIEF agents, rules and skills are installed separately into the Antigravity personal configuration directory. This project folder holds only project-specific context and should be committed to the repository after checking it contains no secrets or private data.

Keep the `project-profile` files current. Antigravity's workspace discovery scans `.agents/` and its direct customization folders; this template uses a project-profile folder as reference material, not as a special Antigravity customization type.
