# Quick Reference: Simplified Variables

## 🚀 Most Common Replacements

### Textarea Variables
```scss
// OLD → NEW
$message-submit-interface-textarea-background-color → $textarea-bg
$message-submit-interface-textarea-background-color-yellow → $textarea-bg-yellow
$message-submit-interface-textarea-placeholder-color → $textarea-placeholder
```

### Button Variables
```scss
// OLD → NEW
$button-small-icon-background-color-default → $btn-icon-bg
$button-small-icon-alternate-background-color → $btn-icon-alt-bg
```

### Session Variables
```scss
// OLD → NEW
$sessions-list-background-color-primary → $session-list-bg-primary
$sessions-list-background-color-secondary → $session-list-bg-secondary
```

### Background Variables
```scss
// OLD → NEW
$background-light → $bg-light
$background-lighter → $bg-lighter
$background-accent → $bg-accent
```

---

## 📏 Spacing Function

### Replace Grid Variables
```scss
// OLD → NEW
$grid-base            → space(1)      // 8px
$grid-base-two        → space(2)      // 16px
$grid-base-three      → space(3)      // 24px
$grid-base-four       → space(4)      // 32px
$grid-base-five       → space(5)      // 40px
$grid-base-six        → space(6)      // 48px
$grid-base-seven      → space(7)      // 56px
$grid-base-eight      → space(8)      // 64px
$grid-base-nine       → space(9)      // 72px
$grid-base-ten        → space(10)     // 80px
$grid-base-eleven     → space(11)     // 88px
$grid-base-twelve     → space(12)     // 96px
```

### Bonus: Fractional Values
```scss
// NEW CAPABILITY (not possible before!)
space(0.5)     // 4px
space(1.5)     // 12px
space(2.5)     // 20px
space(3.5)     // 28px
```

---

## ✨ Quick Examples

### Example 1: Textarea
```scss
// Before
.textarea {
  background: $message-submit-interface-textarea-background-color;
  padding: $grid-base-two;
}

// After
.textarea {
  background: $textarea-bg;
  padding: space(2);
}
```

### Example 2: Button
```scss
// Before
.button {
  background: $button-small-icon-background-color-default;
  border-radius: $grid-base;
  padding: $grid-base-two $grid-base-three;
}

// After
.button {
  background: $btn-icon-bg;
  border-radius: space(1);
  padding: space(2) space(3);
}
```

### Example 3: Session List
```scss
// Before
.session-list {
  background: $sessions-list-background-color-secondary;
  padding: $grid-base-four;
  gap: $grid-base-three;
}

// After
.session-list {
  background: $session-list-bg-secondary;
  padding: space(4);
  gap: space(3);
}
```

---

## 💡 Pro Tips

### 1. Both Systems Work
```scss
// Mix freely - no problem!
.component {
  background: $textarea-bg;                    // NEW
  color: $text-high-emphasis;                  // OLD
  padding: space(3);                           // NEW
  margin: $grid-base-four;                     // OLD
}
```

### 2. Use Fractional Spacing
```scss
// Before: Had to calculate manually
border-radius: 4px;  // Half of $grid-base

// After: Use fractional space()
border-radius: space(0.5);  // Clear intent!
```

### 3. Responsive Spacing
```scss
.card {
  padding: space(2);  // 16px mobile
  
  @media (min-width: $fromMedium) {
    padding: space(3);  // 24px tablet
  }
  
  @media (min-width: $fromLarge) {
    padding: space(4);  // 32px desktop
  }
}
```

---

## 📚 Full Documentation

- **SIMPLIFIED_VARIABLES_GUIDE.md** - Complete usage guide
- **EXAMPLE_SIMPLIFIED_USAGE.scss** - Working code examples
- **COMPLETE_TRANSFORMATION_SUMMARY.md** - Full overview

---

## ✅ Remember

- ✅ All old variable names still work
- ✅ No need to change existing code
- ✅ Use new names in new code
- ✅ Migrate gradually as you touch files
- ✅ space() works with any multiplier
- ✅ 100% backward compatible

---

## 🎯 Quick Win

**Find and Replace (optional):**

1. `$grid-base-three` → `space(3)`
2. `$grid-base-two` → `space(2)`
3. `$grid-base-four` → `space(4)`
4. `$message-submit-interface-textarea-background-color` → `$textarea-bg`
5. `$button-small-icon-background-color-default` → `$btn-icon-bg`

**Result:** Cleaner, more readable SCSS! 🎉

---

**Last Updated:** 2026-02-18  
**Status:** ✅ Ready to Use
