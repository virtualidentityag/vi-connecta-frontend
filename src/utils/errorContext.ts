/**
 * Error Context Utility
 * Collects comprehensive system and browser information for error reporting
 */

export interface SystemInfo {
	browser: string;
	browserVersion: string;
	os: string;
	deviceType: 'mobile' | 'tablet' | 'desktop';
	screenResolution: string;
	viewportSize: string;
	language: string;
	timezone: string;
	online: boolean;
	cookiesEnabled: boolean;
	memory?: {
		limit?: number;
		used?: number;
	};
	timestamp: string;
	url: string;
	userAgent: string;
}

export interface ErrorContextInfo {
	systemInfo: SystemInfo;
	correlationId: string;
	errorType: string;
	errorMessage: string;
	errorStack?: string;
	componentStack?: string;
	requestHistory?: any[];
}

const detectBrowser = (userAgent: string): { name: string; version: string } => {
	let name = 'Unknown';
	let version = 'Unknown';

	if (userAgent.includes('Firefox/')) {
		name = 'Firefox';
		version = userAgent.match(/Firefox\/([0-9.]+)/)?.[1] || 'Unknown';
	} else if (userAgent.includes('Edg/')) {
		name = 'Edge';
		version = userAgent.match(/Edg\/([0-9.]+)/)?.[1] || 'Unknown';
	} else if (userAgent.includes('Chrome/')) {
		name = 'Chrome';
		version = userAgent.match(/Chrome\/([0-9.]+)/)?.[1] || 'Unknown';
	} else if (userAgent.includes('Safari/')) {
		name = 'Safari';
		version = userAgent.match(/Version\/([0-9.]+)/)?.[1] || 'Unknown';
	} else if (userAgent.includes('MSIE') || userAgent.includes('Trident/')) {
		name = 'Internet Explorer';
		version =
			userAgent.match(/(?:MSIE |rv:)([0-9.]+)/)?.[1] || 'Unknown';
	}

	return { name, version };
};

const detectOS = (userAgent: string): string => {
	if (userAgent.includes('Win')) return 'Windows';
	if (userAgent.includes('Mac')) return 'MacOS';
	if (userAgent.includes('Linux')) return 'Linux';
	if (userAgent.includes('Android')) return 'Android';
	if (userAgent.includes('iOS') || userAgent.includes('iPhone')) return 'iOS';
	return 'Unknown';
};

const detectDeviceType = (userAgent: string): 'mobile' | 'tablet' | 'desktop' => {
	if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(userAgent)) {
		return 'tablet';
	}
	if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(userAgent)) {
		return 'mobile';
	}
	return 'desktop';
};

/**
 * Collects comprehensive system information
 */
export const getSystemInfo = (): SystemInfo => {
	const userAgent = navigator.userAgent || '';
	const browser = detectBrowser(userAgent);

	// Get memory info if available (Chrome/Edge)
	const memory =
		(performance as any).memory
			? {
					limit: (performance as any).memory?.jsHeapSizeLimit,
					used: (performance as any).memory?.usedJSHeapSize
			  }
			: undefined;

	return {
		browser: browser.name,
		browserVersion: browser.version,
		os: detectOS(userAgent),
		deviceType: detectDeviceType(userAgent),
		screenResolution: `${screen.width}x${screen.height}`,
		viewportSize: `${window.innerWidth}x${window.innerHeight}`,
		language: navigator.language || 'Unknown',
		timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown',
		online: navigator.onLine,
		cookiesEnabled: navigator.cookieEnabled,
		memory,
		timestamp: new Date().toISOString(),
		url: window.location.href,
		userAgent
	};
};

/**
 * Formats system info as a human-readable string for copy-paste
 */
export const formatSystemInfoForSupport = (systemInfo: SystemInfo): string => {
	const memoryInfo = systemInfo.memory
		? `\nMemory: ${(systemInfo.memory.used! / 1024 / 1024).toFixed(2)}MB / ${(systemInfo.memory.limit! / 1024 / 1024).toFixed(2)}MB`
		: '';

	return `Browser: ${systemInfo.browser} ${systemInfo.browserVersion}
Operating System: ${systemInfo.os}
Device: ${systemInfo.deviceType}
Screen: ${systemInfo.screenResolution}
Viewport: ${systemInfo.viewportSize}
Language: ${systemInfo.language}
Timezone: ${systemInfo.timezone}
Online: ${systemInfo.online ? 'Yes' : 'No'}
Cookies: ${systemInfo.cookiesEnabled ? 'Enabled' : 'Disabled'}${memoryInfo}
URL: ${systemInfo.url}
Time: ${systemInfo.timestamp}`;
};

/**
 * Formats complete error context for support
 */
export const formatErrorContextForSupport = (context: ErrorContextInfo): string => {
	let output = `=== ERROR DETAILS ===
Correlation ID: ${context.correlationId}
Error Type: ${context.errorType}
Message: ${context.errorMessage}

=== SYSTEM INFORMATION ===
${formatSystemInfoForSupport(context.systemInfo)}`;

	if (context.errorStack) {
		output += `\n\n=== STACK TRACE ===
${context.errorStack}`;
	}

	if (context.componentStack) {
		output += `\n\n=== COMPONENT STACK ===
${context.componentStack}`;
	}

	if (context.requestHistory && context.requestHistory.length > 0) {
		output += `\n\n=== RECENT REQUESTS ===
${context.requestHistory.map((req, idx) => `${idx + 1}. ${req.method || 'GET'} ${req.url} - ${req.status || 'pending'}`).join('\n')}`;
	}

	return output;
};

/**
 * Error deduplication manager to prevent spam
 */
class ErrorDeduplicator {
	private recentErrors: Map<string, number> = new Map();
	private readonly THROTTLE_WINDOW = 5000; // 5 seconds
	private readonly MAX_SAME_ERROR = 3; // Max same error in throttle window

	/**
	 * Check if error should be logged/displayed
	 */
	shouldProcess(errorKey: string): boolean {
		const now = Date.now();
		const lastSeen = this.recentErrors.get(errorKey);

		if (!lastSeen || now - lastSeen > this.THROTTLE_WINDOW) {
			// First occurrence or outside throttle window
			this.recentErrors.set(errorKey, now);
			return true;
		}

		// Within throttle window, count occurrences
		const count = Array.from(this.recentErrors.values()).filter(
			(time) => now - time < this.THROTTLE_WINDOW
		).length;

		if (count >= this.MAX_SAME_ERROR) {
			return false; // Throttle this error
		}

		this.recentErrors.set(errorKey, now);
		return true;
	}

	/**
	 * Generate a key for error deduplication
	 */
	static getErrorKey(error: Error | string): string {
		if (typeof error === 'string') {
			return error;
		}
		// Use first line of stack trace or message as key
		const stackLine = error.stack?.split('\n')[1]?.trim() || '';
		return `${error.name}:${error.message}:${stackLine}`;
	}

	/**
	 * Clear old entries
	 */
	cleanup(): void {
		const now = Date.now();
		for (const [key, time] of this.recentErrors.entries()) {
			if (now - time > this.THROTTLE_WINDOW * 2) {
				this.recentErrors.delete(key);
			}
		}
	}
}

export const errorDeduplicator = new ErrorDeduplicator();

// Cleanup every 10 seconds
if (typeof window !== 'undefined') {
	setInterval(() => errorDeduplicator.cleanup(), 10000);
}
