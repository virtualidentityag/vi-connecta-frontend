/**
 * Global Error Handlers
 * Sets up window-level error listeners to catch and log unhandled errors
 */

import {
	apiPostError,
	ERROR_LEVEL_ERROR,
	ERROR_LEVEL_FATAL
} from '../api/apiPostError';
import { errorDeduplicator } from './errorContext';

// Extended ErrorInfo type to include additional context
interface ExtendedErrorInfo {
	componentStack?: string;
	digest?: string;
}

let isInitialized = false;

/**
 * Initialize global error handlers
 */
export const initializeGlobalErrorHandlers = (): void => {
	if (isInitialized) {
		return;
	}

	// Handle uncaught JavaScript errors
	window.addEventListener('error', (event: ErrorEvent) => {
		// Prevent default browser error handling
		event.preventDefault();

		const error = event.error || new Error(event.message);
		const errorKey = `${error.name}:${error.message}:${error.stack?.split('\n')[1]?.trim() || ''}`;

		// Check deduplication
		if (!errorDeduplicator.shouldProcess(errorKey)) {
			console.warn('Global error throttled:', errorKey);
			return;
		}

		// Log to backend
		void apiPostError(
			{
				name: error.name || 'UncaughtError',
				message: error.message || event.message,
				stack: error.stack,
				level: ERROR_LEVEL_ERROR,
				url: event.filename,
				headers: {
					'User-Agent': navigator.userAgent
				}
			},
			{
				componentStack: `Line: ${event.lineno}, Column: ${event.colno}`
			} as ExtendedErrorInfo
		);

		// Log to console for development
		console.error('Uncaught error:', error);
	});

	// Handle unhandled promise rejections
	window.addEventListener('unhandledrejection', (event: PromiseRejectionEvent) => {
		// Prevent default browser error handling
		event.preventDefault();

		const reason = event.reason;
		const error = reason instanceof Error ? reason : new Error(String(reason));
		const errorKey = `${error.name}:${error.message}:${error.stack?.split('\n')[1]?.trim() || ''}`;

		// Check deduplication
		if (!errorDeduplicator.shouldProcess(errorKey)) {
			console.warn('Unhandled rejection throttled:', errorKey);
			return;
		}

		// Log to backend
		void apiPostError(
			{
				name: error.name || 'UnhandledPromiseRejection',
				message: error.message || 'Promise rejected without error',
				stack: error.stack,
				level: ERROR_LEVEL_ERROR,
				headers: {
					'User-Agent': navigator.userAgent
				}
			},
			{
				componentStack: 'Unhandled Promise Rejection'
			} as ExtendedErrorInfo
		);

		// Log to console for development
		console.error('Unhandled promise rejection:', reason);
	});

	// Detect offline/online status changes
	window.addEventListener('offline', () => {
		console.warn('Application went offline');
		// You could show a notification here
	});

	window.addEventListener('online', () => {
		console.info('Application is back online');
		// You could clear offline notifications here
	});

	isInitialized = true;
};

/**
 * Check if the browser is currently online
 */
export const isOnline = (): boolean => {
	return navigator.onLine;
};

/**
 * Get a descriptive error message based on network status and error
 */
export const getNetworkAwareErrorMessage = (error: Error): string => {
	if (!isOnline()) {
		return 'You appear to be offline. Please check your internet connection and try again.';
	}

	if (error.message.includes('timeout') || error.message.includes('Timeout')) {
		return 'The request took too long to complete. Please try again.';
	}

	if (error.message.includes('fetch') || error.message.includes('network')) {
		return 'A network error occurred. Please check your connection and try again.';
	}

	return error.message || 'An unexpected error occurred.';
};
