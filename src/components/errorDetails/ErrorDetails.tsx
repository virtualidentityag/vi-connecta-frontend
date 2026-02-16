import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import { Button, BUTTON_TYPES } from '../button/Button';
import { formatErrorContextForSupport, ErrorContextInfo } from '../../utils/errorContext';
import './errorDetails.styles.scss';

export interface ErrorDetailsProps {
	errorContext: ErrorContextInfo;
	showDetails?: boolean;
	className?: string;
}

export const ErrorDetails: React.FC<ErrorDetailsProps> = ({
	errorContext,
	showDetails = false,
	className
}) => {
	const { t: translate } = useTranslation();
	const [isExpanded, setIsExpanded] = useState(showDetails);
	const [copySuccess, setCopySuccess] = useState(false);

	const handleCopyToClipboard = async () => {
		const errorText = formatErrorContextForSupport(errorContext);

		try {
			if (navigator.clipboard && navigator.clipboard.writeText) {
				await navigator.clipboard.writeText(errorText);
			} else {
				// Fallback for older browsers
				const textArea = document.createElement('textarea');
				textArea.value = errorText;
				textArea.style.position = 'fixed';
				textArea.style.left = '-999999px';
				document.body.appendChild(textArea);
				textArea.select();
				document.execCommand('copy');
				document.body.removeChild(textArea);
			}

			setCopySuccess(true);
			setTimeout(() => setCopySuccess(false), 3000);
		} catch (err) {
			console.error('Failed to copy error details:', err);
		}
	};

	const toggleDetails = () => {
		setIsExpanded(!isExpanded);
	};

	return (
		<div className={clsx('errorDetails', className)}>
			<div className="errorDetails__header">
				<p className="errorDetails__referenceLabel">
					{translate('errorDetails.referenceId')}:
				</p>
				<code className="errorDetails__correlationId">
					{errorContext.correlationId}
				</code>
			</div>

			<div className="errorDetails__actions">
				<Button
					item={{
						type: BUTTON_TYPES.SECONDARY,
						label: copySuccess
							? translate('errorDetails.copied')
							: translate('errorDetails.copyDetails'),
						smallButton: true
					}}
					buttonHandle={handleCopyToClipboard}
					disabled={copySuccess}
				/>
				<Button
					item={{
						type: BUTTON_TYPES.TERTIARY,
						label: isExpanded
							? translate('errorDetails.hideDetails')
							: translate('errorDetails.showDetails'),
						smallButton: true
					}}
					buttonHandle={toggleDetails}
				/>
			</div>

			{isExpanded && (
				<div className="errorDetails__expandedContent">
					<div className="errorDetails__section">
						<h4 className="errorDetails__sectionTitle">
							{translate('errorDetails.systemInfo')}
						</h4>
						<dl className="errorDetails__list">
							<dt>{translate('errorDetails.browser')}:</dt>
							<dd>
								{errorContext.systemInfo.browser}{' '}
								{errorContext.systemInfo.browserVersion}
							</dd>
							<dt>{translate('errorDetails.os')}:</dt>
							<dd>{errorContext.systemInfo.os}</dd>
							<dt>{translate('errorDetails.device')}:</dt>
							<dd>{errorContext.systemInfo.deviceType}</dd>
							<dt>{translate('errorDetails.screen')}:</dt>
							<dd>{errorContext.systemInfo.screenResolution}</dd>
							<dt>{translate('errorDetails.viewport')}:</dt>
							<dd>{errorContext.systemInfo.viewportSize}</dd>
							<dt>{translate('errorDetails.language')}:</dt>
							<dd>{errorContext.systemInfo.language}</dd>
							<dt>{translate('errorDetails.timezone')}:</dt>
							<dd>{errorContext.systemInfo.timezone}</dd>
							<dt>{translate('errorDetails.online')}:</dt>
							<dd>
								{errorContext.systemInfo.online
									? translate('errorDetails.yes')
									: translate('errorDetails.no')}
							</dd>
							{errorContext.systemInfo.memory && (
								<>
									<dt>{translate('errorDetails.memory')}:</dt>
									<dd>
										{(
											errorContext.systemInfo.memory.used! /
											1024 /
											1024
										).toFixed(2)}
										MB /{' '}
										{(
											errorContext.systemInfo.memory.limit! /
											1024 /
											1024
										).toFixed(2)}
										MB
									</dd>
								</>
							)}
						</dl>
					</div>

					{errorContext.errorStack && (
						<div className="errorDetails__section">
							<h4 className="errorDetails__sectionTitle">
								{translate('errorDetails.stackTrace')}
							</h4>
							<pre className="errorDetails__stackTrace">
								{errorContext.errorStack}
							</pre>
						</div>
					)}

					{errorContext.requestHistory &&
						errorContext.requestHistory.length > 0 && (
							<div className="errorDetails__section">
								<h4 className="errorDetails__sectionTitle">
									{translate('errorDetails.recentRequests')}
								</h4>
								<ul className="errorDetails__requestList">
									{errorContext.requestHistory.map((req, idx) => (
										<li key={idx}>
											<code>
												{req.method || 'GET'} {req.url} -{' '}
												{req.status || 'pending'}
											</code>
										</li>
									))}
								</ul>
							</div>
						)}
				</div>
			)}

			<p className="errorDetails__supportText">
				{translate('errorDetails.supportMessage')}
			</p>
		</div>
	);
};
