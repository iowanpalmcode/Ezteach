# UI Components & Wireframes

This file lists primary UI components, props, and simple wireframe notes for the Explore Mode prototype.

## Components

- `Header` — app title, XP counter, profile placeholder.
- `Toolbox` — list of draggable block types (Text, Decision, API).
- `DragDropCanvas` — drop target; displays placed blocks; supports selecting blocks.
- `Block` — visual representation of a block on the canvas (type, editable title).
- `ProjectPanel` — save/load project controls, project title input.
- `StudioView` — formatted JSON viewer and basic editing textarea.

## Wireframes (textual)

- Top: `Header` with title and XP.
- Left column (or top on mobile): `Toolbox` with draggable items.
- Main area: `DragDropCanvas` showing dropped blocks as cards.
- Right side: `ProjectPanel` with Save / Load / Export buttons.

## Accessibility notes
- Use large buttons (44px minimum tap target).
- Ensure color contrast for text on background colors.
- Provide keyboard support for adding and selecting blocks.
