# Enhanced Error Handling Documentation

## Overview

This document describes the comprehensive error handling improvements implemented in the frontend application. The new error handling system provides:

1. **Clear and robust error handling** - Multiple layers of error capture (frontend & backend)
2. **User-friendly error messages** - Localized, readable error descriptions with MUI components
3. **Detailed debug information** - System information and stack traces for support teams
4. **Backward compatibility** - 100% API and backward compatible

## Error Catching Coverage

### Frontend Errors (Console Errors) ✅

The system **DOES** catch frontend errors properly:

1. **Uncaught JavaScript Errors** - `window.onerror` handler
   - Syntax errors, reference errors, type errors
   - Errors thrown in event handlers
   - Errors thrown in setTimeout/setInterval callbacks
   - Example: `throw new Error('Something went wrong')`

2. **Unhandled Promise Rejections** - `window.unhandledrejection` handler
   - Promises rejected without `.catch()` handler
   - Async function errors not caught
   - Example: `Promise.reject(new Error('Failed'))`

3. **React Component Errors** - `ErrorBoundary` component
   - Errors in render methods
   - Errors in lifecycle methods
   - Errors in component event handlers
   - Example: Component throws during render

### Backend Errors ✅

Backend errors are also caught and handled:

1. **HTTP Errors** - Intercepted in fetchData
   - 400, 401, 404, 500 responses
   - Network failures
   - Timeout errors

2. **API Response Errors**
   - Invalid JSON responses
   - Unexpected response formats

### What is NOT Caught

Note: The following are NOT caught as "errors":
- `console.error()` messages (these are just log messages, not actual errors)
- `console.warn()` messages
- `console.log()` messages

These are informational logging only and don't represent actual JavaScript errors.

## Components

### 1. Error Context Utility (`src/utils/errorContext.ts`)

Collects comprehensive system information when errors occur:

- **Browser**: Name and version detection
- **Operating System**: Platform detection
- **Device Type**: Mobile, tablet, or desktop
- **Screen & Viewport**: Resolution information
- **Memory Usage**: Heap size (when available)
- **Network Status**: Online/offline detection
- **Locale**: Language and timezone
- **Timestamp & URL**: When and where the error occurred

#### Usage Example:

```typescript
import { getSystemInfo, formatSystemInfoForSupport } from './utils/errorContext';

const systemInfo = getSystemInfo();
const formattedInfo = formatSystemInfoForSupport(systemInfo);
```

### 2. Error Details Component (`src/components/errorDetails/ErrorDetails.tsx`)

User-friendly component that displays error information with:

- **Correlation ID**: Unique identifier for tracking
- **Copy to Clipboard**: One-click copy of all debug information
- **Expandable Details**: Technical information hidden by default
- **System Information**: Browser, OS, device, memory, etc.
- **Stack Trace**: When available
- **Recent Requests**: Last API calls made

#### Usage Example:

```typescript
import { ErrorDetails } from './components/errorDetails/ErrorDetails';
import { ErrorContextInfo } from './utils/errorContext';

<ErrorDetails errorContext={errorContext} showDetails={false} />
```

### 3. Enhanced Error Page (`src/components/error/Error.tsx`)

Improved error pages (400, 401, 404, 500) with:

- **Action Buttons**: Retry and/or Login options
- **Better UX**: Contextual illustrations and messages
- **Integrated Error Details**: ErrorDetails component embedded
- **Localization**: Support for EN, DE, DE@informal, DE@easy

### 5. Global Error Handlers (`src/utils/globalErrorHandlers.ts`)

Catches unhandled errors application-wide:

- **window.onerror**: Uncaught JavaScript errors (syntax errors, reference errors, etc.)
- **unhandledrejection**: Unhandled promise rejections (async errors)
- **Online/Offline Detection**: Network status monitoring
- **Error Deduplication**: Prevents error spam (5s throttle window, max 3 per error)

Automatically initialized in the App component.

**Frontend Error Coverage:**
- ✅ Uncaught exceptions
- ✅ Unhandled promise rejections
- ✅ setTimeout/setInterval errors
- ✅ Event handler errors
- ✅ Async function errors
- ❌ console.error() (these are logs, not errors)

### 6. Enhanced Error Boundary (`src/components/app/ErrorBoundary.tsx`)

React Error Boundary with improvements:

- **System Information Collection**: Automatically gathers context
- **Error Deduplication**: Prevents duplicate error reports
- **Graceful Degradation**: Shows loading state while redirecting

### 7. Enhanced API Error Posting (`src/api/apiPostError.ts`)

Backend error logging with:

- **Automatic System Info**: Includes browser, OS, etc.
- **Stack Trace Parsing**: Human-readable stack traces
- **Correlation IDs**: Links frontend and backend errors
- **Request History**: Last 10 HTTP requests

## Error Flow

### Normal Runtime Errors

```
1. Error Occurs
   ↓
2. ErrorBoundary catches React errors
   ↓
3. System info collected
   ↓
4. Error deduplicated
   ↓
5. Posted to backend (apiPostError)
   ↓
6. User redirected to appropriate error page
   ↓
7. ErrorDetails component displays info
```

### Uncaught Errors

```
1. Uncaught Error / Promise Rejection
   ↓
2. Global handler catches (window.onerror/unhandledrejection)
   ↓
3. System info collected
   ↓
4. Error deduplicated
   ↓
5. Posted to backend (apiPostError)
   ↓
6. Logged to console (development)
```

## Translation Keys

### English (en/common.json)
```json
{
  "error": {
    "retry": "Try again",
    "statusCodes": { ... }
  },
  "errorDetails": {
    "referenceId": "Reference ID",
    "copyDetails": "Copy error details",
    "copied": "Copied!",
    "showDetails": "Show technical details",
    ...
  }
}
```

### German (de/common.json)
```json
{
  "error": {
    "retry": "Erneut versuchen",
    "statusCodes": { ... }
  },
  "errorDetails": {
    "referenceId": "Referenz-ID",
    "copyDetails": "Fehlerdetails kopieren",
    "copied": "Kopiert!",
    "showDetails": "Technische Details anzeigen",
    ...
  }
}
```

Similar translations exist for DE@informal and DE@easy variants.

## Error Deduplication

The error deduplication mechanism prevents error spam:

- **Throttle Window**: 5 seconds
- **Max Same Error**: 3 occurrences per throttle window
- **Automatic Cleanup**: Old entries removed every 10 seconds

This ensures that:
- Users aren't overwhelmed with duplicate error reports
- Backend isn't flooded with identical errors
- Support teams see unique errors, not spam

## System Information Collected

For each error, the following information is automatically collected:

```typescript
{
  browser: "Chrome 120.0",
  browserVersion: "120.0.6099.129",
  os: "Windows",
  deviceType: "desktop",
  screenResolution: "1920x1080",
  viewportSize: "1536x864",
  language: "en-US",
  timezone: "America/New_York",
  online: true,
  cookiesEnabled: true,
  memory: {
    limit: 2172649472,
    used: 41943040
  },
  timestamp: "2026-02-16T15:00:00.000Z",
  url: "https://example.com/app",
  userAgent: "Mozilla/5.0 ..."
}
```

## Backward Compatibility

All changes are 100% backward compatible:

- **Existing error handling**: Still works unchanged
- **API contracts**: No breaking changes
- **Error logging**: Enhanced, not replaced
- **Error pages**: Improved, not reimplemented
- **Translation keys**: Added, not modified (except new keys)

## Support Team Usage

### For End Users

1. When an error occurs, users see a friendly error page
2. Click "Show technical details" to expand error information
3. Click "Copy error details" to copy all debug information
4. Paste the information in a support ticket or email

### For Developers

1. Check console for logged errors (development mode)
2. Use correlation ID to find error in backend logs
3. Review system information to understand user's environment
4. Check recent requests to understand what led to the error
5. Examine stack trace for debugging

## Configuration

### Disable Error Boundary (Development)

```bash
# Environment variable
VITE_DISABLE_ERROR_BOUNDARY=1

# Or in localStorage
localStorage.setItem('STORAGE_KEY_ERROR_BOUNDARY', '0')
```

### Correlation ID Display

Correlation IDs are shown based on configuration in `appConfig.requestCollector.showCorrelationId`:
- `consultant`: Show for consultants
- `user`: Show for regular users
- `other`: Show for unauthenticated users

## Testing

### Manual Testing Scenarios

1. **Trigger Runtime Error**:
   - Throw an error in a component
   - Verify ErrorBoundary catches it
   - Check error page displays
   - Verify system info is collected

2. **Trigger Uncaught Error**:
   - Use setTimeout to throw an error
   - Verify global handler catches it
   - Check console logging

3. **Trigger Promise Rejection**:
   - Reject a promise without catch
   - Verify unhandledrejection handler catches it
   - Check backend logging

4. **Test Copy to Clipboard**:
   - Navigate to error page
   - Expand details
   - Click copy button
   - Paste and verify content

5. **Test Localization**:
   - Switch language
   - Verify error messages translate
   - Check all language variants

## Future Improvements

Potential enhancements for future releases:

1. **Session Replay**: Record user actions before error
2. **Error Categorization**: Group similar errors
3. **User Notification**: Show toast notifications for non-critical errors
4. **Network Request Interceptor**: Enhanced API error handling
5. **Performance Monitoring**: Track error impact on performance
6. **Analytics Integration**: Send error metrics to analytics

## Files Changed/Added

### New Files
- `src/utils/errorContext.ts` - System information collection
- `src/utils/globalErrorHandlers.ts` - Global error listeners
- `src/components/errorDetails/ErrorDetails.tsx` - Error details UI component
- `src/components/errorDetails/errorDetails.styles.scss` - Styles for error details
- `docs/ERROR_HANDLING.md` - This documentation

### Modified Files
- `src/api/apiPostError.ts` - Enhanced with system info
- `src/components/app/ErrorBoundary.tsx` - Added deduplication and system info
- `src/components/app/app.tsx` - Initialize global handlers
- `src/components/error/Error.tsx` - Enhanced UI with ErrorDetails
- `src/components/error/error.styles.scss` - Added action button styles
- `src/resources/i18n/en/common.json` - New translation keys
- `src/resources/i18n/de/common.json` - New translation keys
- `src/resources/i18n/de@informal/common.json` - New translation keys
- `src/resources/i18n/de@easy/common.json` - New translation keys

## Support

For questions or issues with the error handling system:

1. Check this documentation first
2. Review error logs in the backend
3. Use correlation IDs to track specific errors
4. Contact the development team with specific error details
