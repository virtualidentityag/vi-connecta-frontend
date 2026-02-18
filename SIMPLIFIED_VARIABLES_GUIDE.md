# Simplified Variable System - Usage Guide

## Overview

This guide shows how to use the new simplified variable naming system that makes SCSS development faster and more intuitive while maintaining 100% backward compatibility.

## What's New?

### ✨ Intuitive Short Names

Instead of extremely long variable names, you can now use short, clear aliases:

| Old (Still Works) | New (Recommended) | Purpose |
|-------------------|-------------------|---------|
| `$message-submit-interface-textarea-background-color` | `$textarea-bg` | Textarea background |
| `$message-submit-interface-textarea-background-color-yellow` | `$textarea-bg-yellow` | Yellow theme textarea |
| `$message-submit-interface-textarea-placeholder-color` | `$textarea-placeholder` | Placeholder text color |
| `$button-small-icon-background-color-default` | `$btn-icon-bg` | Button icon background |
| `$button-small-icon-alternate-background-color` | `$btn-icon-alt-bg` | Alt button icon bg |
| `$sessions-list-background-color-primary` | `$session-list-bg-primary` | Session list primary bg |
| `$sessions-list-background-color-secondary` | `$session-list-bg-secondary` | Session list secondary bg |
| `$background-light` | `$bg-light` | Light background |
| `$background-lighter` | `$bg-lighter` | Lighter background |
| `$background-accent` | `$bg-accent` | Accent background |

### 🔧 Spacing Helper Function

Instead of individual variables for each spacing multiple, use the `space()` function:

**OLD WAY:**
```scss
// Had to use individual variables
margin-top: $grid-base-three;      // 24px
padding: $grid-base-two;           // 16px
gap: $grid-base-five;              // 40px
```

**NEW WAY:**
```scss
// Use the space() function with any multiplier
margin-top: space(3);    // 24px (3 × 8px)
padding: space(2);       // 16px (2 × 8px)
gap: space(5);           // 40px (5 × 8px)
margin: space(1.5);      // 12px (even fractional values work!)
```

## Migration Examples

### Example 1: Textarea Styles

**Before:**
```scss
.my-textarea {
  background-color: $message-submit-interface-textarea-background-color;
  
  &::placeholder {
    color: $message-submit-interface-textarea-placeholder-color;
  }
  
  &.yellow-theme {
    background-color: $message-submit-interface-textarea-background-color-yellow;
  }
}
```

**After (Simplified):**
```scss
.my-textarea {
  background-color: $textarea-bg;
  
  &::placeholder {
    color: $textarea-placeholder;
  }
  
  &.yellow-theme {
    background-color: $textarea-bg-yellow;
  }
}
```

### Example 2: Button Icon Styles

**Before:**
```scss
.icon-button {
  background-color: $button-small-icon-background-color-default;
  
  &.alternate {
    background-color: $button-small-icon-alternate-background-color;
  }
}
```

**After (Simplified):**
```scss
.icon-button {
  background-color: $btn-icon-bg;
  
  &.alternate {
    background-color: $btn-icon-alt-bg;
  }
}
```

### Example 3: Spacing System

**Before:**
```scss
.card {
  padding: $grid-base-three;
  margin-bottom: $grid-base-four;
  gap: $grid-base-two;
  border-radius: $grid-base;
}
```

**After (Simplified):**
```scss
.card {
  padding: space(3);      // More readable: 3 units of spacing
  margin-bottom: space(4); // Immediately understand: 4 units
  gap: space(2);          // Clear and concise
  border-radius: space(1); // Consistent pattern
}
```

### Example 4: Session List Backgrounds

**Before:**
```scss
.sessions-list {
  background-color: $sessions-list-background-color-secondary;
  
  &__header {
    background-color: $sessions-list-background-color-primary;
  }
}
```

**After (Simplified):**
```scss
.sessions-list {
  background-color: $session-list-bg-secondary;
  
  &__header {
    background-color: $session-list-bg-primary;
  }
}
```

### Example 5: Background Colors

**Before:**
```scss
.panel {
  background: $background-lighter;
  border: 1px solid $background-accent;
  
  &:hover {
    background: $background-light;
  }
}
```

**After (Simplified):**
```scss
.panel {
  background: $bg-lighter;
  border: 1px solid $bg-accent;
  
  &:hover {
    background: $bg-light;
  }
}
```

## Naming Conventions

The simplified system follows these patterns:

### Abbreviations Used
- `bg` = background
- `btn` = button
- `alt` = alternate
- `primary` = primary (kept full for clarity)
- `secondary` = secondary (kept full for clarity)

### Structure
- `$component-property-variant`
- Examples:
  - `$textarea-bg` (component: textarea, property: background)
  - `$btn-icon-bg` (component: button icon, property: background)
  - `$session-list-bg-primary` (component: session list, property: background, variant: primary)

### Spacing Function
- `space($multiplier)` where multiplier is the number of 8px units
- Examples:
  - `space(1)` = 8px
  - `space(2)` = 16px
  - `space(3)` = 24px
  - `space(1.5)` = 12px (fractional values supported)

## 100% Backward Compatibility

**Important:** All old variable names still work! You can mix old and new names:

```scss
.component {
  // Old and new can be used together
  background: $textarea-bg;                                          // New simplified
  color: $message-submit-interface-textarea-placeholder-color;       // Old still works
  padding: space(3);                                                 // New function
  margin: $grid-base-four;                                           // Old still works
}
```

This means:
- ✅ **Existing code** continues to work without changes
- ✅ **New code** can use simplified names for better readability
- ✅ **Gradual migration** - update as you touch files
- ✅ **No breaking changes** - both systems coexist peacefully

## When to Use What?

### Use Simplified Names When:
- ✅ Writing new component styles
- ✅ Refactoring existing components
- ✅ You want clearer, more readable code
- ✅ Working with frequently-used variables

### Keep Old Names When:
- ✅ Making minimal changes to existing files
- ✅ You're unsure about the change
- ✅ The file already uses old names consistently

## Benefits

### For Developers
- 🚀 **Faster to type** - Less characters, same functionality
- 📖 **Easier to read** - Clear, intuitive names
- 🔍 **Easier to remember** - Consistent patterns
- 💡 **Better IDE autocomplete** - Shorter suggestions

### For Code Quality
- ✨ **Modern SCSS patterns** - Functions over repetitive variables
- 🎯 **Consistent naming** - Clear conventions followed
- 📚 **Self-documenting** - Names explain their purpose
- 🔧 **Maintainable** - Easier to understand and modify

## Examples in the Wild

Look at these component files for examples of using the simplified system:

```scss
// In your components, you can now write:
.my-component {
  background: $bg-light;           // Instead of $background-light
  padding: space(3);               // Instead of $grid-base-three
  
  .textarea {
    background: $textarea-bg;       // Instead of $message-submit-interface-textarea-background-color
    
    &::placeholder {
      color: $textarea-placeholder; // Instead of $message-submit-interface-textarea-placeholder-color
    }
  }
  
  .button-icon {
    background: $btn-icon-bg;       // Instead of $button-small-icon-background-color-default
    border-radius: space(0.5);      // 4px - even fractional multipliers work!
    
    &:hover {
      background: $btn-icon-alt-bg; // Instead of $button-small-icon-alternate-background-color
    }
  }
}
```

## Questions?

The simplified system is designed to make your SCSS development experience better while maintaining full compatibility. If you have questions or suggestions:

1. Check if the old variable name still works (it should!)
2. Reference this guide for naming patterns
3. Look at the source in `settings.scss` (search for "SIMPLIFIED VARIABLE ALIASES")

## Summary

✅ **Shorter, clearer variable names**  
✅ **Powerful spacing function**  
✅ **100% backward compatible**  
✅ **Zero breaking changes**  
✅ **Better developer experience**  

Happy styling! 🎨
