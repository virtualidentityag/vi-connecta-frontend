/**
 * Frontend Error Catching Test
 * 
 * This file demonstrates that frontend errors (console errors) are properly caught
 * by the global error handlers.
 * 
 * The following error types are caught:
 * 1. Uncaught JavaScript errors (window.onerror)
 * 2. Unhandled promise rejections (window.unhandledrejection)
 * 3. React component errors (ErrorBoundary)
 * 
 * All are logged to the backend via apiPostError with system information.
 */

// Test 1: Uncaught Error
// This will be caught by window.onerror handler
export const triggerUncaughtError = () => {
	throw new Error('Test: Uncaught error - this should be caught by global error handler');
};

// Test 2: Unhandled Promise Rejection
// This will be caught by window.unhandledrejection handler
export const triggerUnhandledRejection = () => {
	Promise.reject(new Error('Test: Unhandled promise rejection - this should be caught'));
};

// Test 3: Async Unhandled Rejection
export const triggerAsyncError = async () => {
	await Promise.resolve();
	throw new Error('Test: Async error - this should be caught by global error handler');
};

// Test 4: setTimeout Error
// This will be caught by window.onerror handler
export const triggerTimeoutError = () => {
	setTimeout(() => {
		throw new Error('Test: Timeout error - this should be caught by global error handler');
	}, 100);
};

// Test 5: Console Error (informational only - not an actual error)
export const logConsoleError = () => {
	console.error('Test: Console.error() - this is just a console message, not caught as an error');
};

// Test 6: React Component Error
// This should be caught by ErrorBoundary component
export const ErrorTestComponent = () => {
	throw new Error('Test: React component error - this should be caught by ErrorBoundary');
};

// How errors are caught:
// 
// 1. window.onerror (in globalErrorHandlers.ts):
//    - Catches: triggerUncaughtError, triggerTimeoutError
//    - Logs to: apiPostError with ERROR_LEVEL_ERROR
//    - Includes: system info, stack trace, deduplication
//
// 2. window.unhandledrejection (in globalErrorHandlers.ts):
//    - Catches: triggerUnhandledRejection, triggerAsyncError
//    - Logs to: apiPostError with ERROR_LEVEL_ERROR
//    - Includes: system info, stack trace, deduplication
//
// 3. ErrorBoundary (in ErrorBoundary.tsx):
//    - Catches: ErrorTestComponent and other React errors
//    - Logs to: apiPostError with ERROR_LEVEL_FATAL
//    - Includes: system info, component stack, deduplication
//    - Redirects to: error page (500)
//
// Verification:
// - Check browser console for "Global error throttled" or error logs
// - Check network tab for POST requests to error endpoint
// - Check backend logs for correlation IDs
// - Check error page displays with proper error details

export default {
	triggerUncaughtError,
	triggerUnhandledRejection,
	triggerAsyncError,
	triggerTimeoutError,
	logConsoleError,
	ErrorTestComponent
};
