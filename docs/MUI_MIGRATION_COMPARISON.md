# Error Page Component Migration: Before vs After

## Before: Custom HTML/SCSS Components

### Error.tsx (Before)
```tsx
// Used custom divs and classes
<div className={clsx('errorPage', `errorPage--${type}`)}>
  <header className={`errorPage__header ${!fromL ? 'mobile' : ''}`}>
    <LocaleSwitch />
  </header>
  <div className="errorPage__main">
    <span className="errorPage__illustrationWrapper">
      <Icon className="errorPage__illustration" />
    </span>
    <div className="errorPage__content">
      <h1 className="errorPage__headline">{headline}</h1>
      <p className="errorPage__infoText">{description}</p>
      <div className="errorPage__actions">
        <Button {...} />
      </div>
      <ErrorDetails {...} />
    </div>
  </div>
</div>
```

**Issues:**
- ❌ No integration with MUI theme system
- ❌ Manual spacing and responsive breakpoints
- ❌ Inconsistent with other app components
- ❌ Harder to maintain custom SCSS

### ErrorDetails.tsx (Before)
```tsx
// Used custom divs, dl/dt/dd, and classes
<div className={clsx('errorDetails', className)}>
  <div className="errorDetails__header">
    <p className="errorDetails__referenceLabel">Reference ID:</p>
    <code className="errorDetails__correlationId">{correlationId}</code>
  </div>
  <div className="errorDetails__actions">
    <Button {...} />
  </div>
  {isExpanded && (
    <div className="errorDetails__expandedContent">
      <div className="errorDetails__section">
        <h4 className="errorDetails__sectionTitle">System Info</h4>
        <dl className="errorDetails__list">
          <dt>Browser:</dt>
          <dd>{browser}</dd>
        </dl>
      </div>
    </div>
  )}
</div>
```

**Issues:**
- ❌ Custom dl/dt/dd structure
- ❌ No smooth animations for expansion
- ❌ Manual styling for all elements
- ❌ No theme integration

---

## After: MUI Components

### Error.tsx (After)
```tsx
// Uses MUI components throughout
<Box
  className={`errorPage errorPage--${type}`}
  sx={{
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    bgcolor: 'background.default'
  }}
>
  <Box component="header" sx={{ display: 'flex', justifyContent: 'flex-end', p: fromL ? 3 : 2 }}>
    <LocaleSwitch />
  </Box>
  
  <Container
    maxWidth="lg"
    sx={{
      flex: 1,
      display: 'flex',
      flexDirection: { xs: 'column', lg: 'row' },
      alignItems: 'center',
      py: { xs: 3, lg: 4 },
      gap: { xs: 3, lg: 6 }
    }}
  >
    <Box sx={{ display: 'flex', bgcolor: 'action.hover', borderRadius: '50%' }}>
      <Icon />
    </Box>
    
    <Box sx={{ textAlign: { xs: 'center', lg: 'left' } }}>
      <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2rem', lg: '2.5rem' } }}>
        {headline}
      </Typography>
      <Typography variant="body1" sx={{ fontSize: '1.25rem', lineHeight: 1.75 }}>
        {description}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <Button {...} />
      </Stack>
      <ErrorDetails {...} />
    </Box>
  </Container>
</Box>
```

**Benefits:**
- ✅ Full MUI theme integration
- ✅ Responsive breakpoints via sx prop ({ xs, sm, md, lg })
- ✅ Theme colors (background.default, action.hover, etc.)
- ✅ Consistent with rest of app
- ✅ Less custom CSS needed

### ErrorDetails.tsx (After)
```tsx
// Uses MUI components throughout
<Paper elevation={2} sx={{ mt: 4, p: 3, bgcolor: 'background.paper', borderRadius: 1 }}>
  <Box sx={{ mb: 2 }}>
    <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary', fontWeight: 500 }}>
      Reference ID:
    </Typography>
    <Chip
      label={correlationId}
      sx={{
        fontFamily: 'monospace',
        '& .MuiChip-label': { whiteSpace: 'normal', wordBreak: 'break-all' }
      }}
    />
  </Box>

  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 2 }}>
    <Button {...} />
  </Stack>

  <Collapse in={isExpanded}>
    <Box sx={{ pt: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 500 }}>
        System Info
      </Typography>
      <List dense>
        <ListItem>
          <ListItemText
            primary="Browser"
            secondary={browser}
            primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
            secondaryTypographyProps={{ color: 'text.primary' }}
          />
        </ListItem>
      </List>
    </Box>
  </Collapse>

  <Divider sx={{ my: 2 }} />
  
  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
    Support message
  </Typography>
</Paper>
```

**Benefits:**
- ✅ Paper component with proper elevation
- ✅ Chip component for correlation ID
- ✅ Collapse component with smooth animation
- ✅ List/ListItem for structured data
- ✅ Typography variants for consistency
- ✅ Theme colors throughout
- ✅ Divider for visual separation

---

## Key MUI Components Used

### Layout & Structure
- **Box** - Flexible container with sx prop for styling
- **Container** - Responsive content width management
- **Stack** - Flexbox layout with spacing
- **Paper** - Elevated surface with shadow

### Typography
- **Typography** - Text with theme variants (h1, body1, body2, subtitle2)
- **Chip** - Compact element for displaying tags/IDs

### Display
- **List/ListItem/ListItemText** - Structured lists
- **Collapse** - Animated expandable content
- **Divider** - Visual separation line

### Theme Integration
- Uses theme colors: `background.default`, `background.paper`, `text.primary`, `text.secondary`, `action.hover`
- Uses theme spacing: `p: 3` (padding), `mb: 2` (margin-bottom), `gap: { xs: 3, lg: 6 }`
- Uses responsive breakpoints: `{ xs: 'column', lg: 'row' }`

---

## Comparison Summary

| Aspect | Before | After |
|--------|--------|-------|
| Components | Custom divs | MUI Box, Container, Paper |
| Typography | h1, p tags | MUI Typography |
| Layout | Manual flex/grid | MUI Stack, Container |
| Spacing | Custom CSS | Theme spacing (sx prop) |
| Colors | Custom SCSS | Theme colors |
| Responsive | Manual media queries | MUI breakpoints |
| Animations | CSS transitions | MUI Collapse |
| Lists | dl/dt/dd | MUI List/ListItem |
| Elevation | Custom box-shadow | MUI Paper elevation |
| Theme Integration | ❌ None | ✅ Full integration |

---

## Result

The error pages are now:
- ✅ Fully integrated with MUI theme
- ✅ Consistent with rest of application
- ✅ Easier to maintain (less custom CSS)
- ✅ More accessible (MUI components have built-in a11y)
- ✅ Better responsive design (theme breakpoints)
- ✅ Smoother animations (MUI Collapse)
- ✅ More professional appearance
