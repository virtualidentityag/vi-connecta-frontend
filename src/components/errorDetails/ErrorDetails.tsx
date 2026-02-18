import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Box,
	Paper,
	Typography,
	Chip,
	Stack,
	Collapse,
	List,
	ListItem,
	ListItemText,
	Divider
} from '@mui/material';
import { Button, BUTTON_TYPES } from '../button/Button';
import { formatErrorContextForSupport, ErrorContextInfo, bytesToMB } from '../../utils/errorContext';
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
		<Paper
			className={`errorDetails ${className || ''}`}
			elevation={2}
			sx={{
				mt: 4,
				p: 3,
				bgcolor: 'background.paper',
				borderRadius: 1
			}}
		>
			<Box className="errorDetails__header" sx={{ mb: 2 }}>
				<Typography
					variant="body2"
					className="errorDetails__referenceLabel"
					sx={{ mb: 1, color: 'text.secondary', fontWeight: 500 }}
				>
					{translate('errorDetails.referenceId')}:
				</Typography>
				<Chip
					label={errorContext.correlationId}
					className="errorDetails__correlationId"
					sx={{
						fontFamily: 'monospace',
						fontSize: '0.875rem',
						maxWidth: '100%',
						height: 'auto',
						'& .MuiChip-label': {
							display: 'block',
							whiteSpace: 'normal',
							wordBreak: 'break-all',
							py: 1
						}
					}}
				/>
			</Box>

			<Stack
				direction={{ xs: 'column', sm: 'row' }}
				spacing={1}
				className="errorDetails__actions"
				sx={{ mb: 2 }}
			>
				<Button
					item={{
						type: BUTTON_TYPES.SECONDARY,
						label: copySuccess
							? translate('errorDetails.copied')
							: translate('errorDetails.copyDetails')
					}}
					buttonHandle={handleCopyToClipboard}
					disabled={copySuccess}
				/>
				<Button
					item={{
						type: BUTTON_TYPES.TERTIARY,
						label: isExpanded
							? translate('errorDetails.hideDetails')
							: translate('errorDetails.showDetails')
					}}
					buttonHandle={toggleDetails}
				/>
			</Stack>

			<Collapse in={isExpanded}>
				<Box className="errorDetails__expandedContent" sx={{ pt: 2 }}>
					<Box className="errorDetails__section" sx={{ mb: 3 }}>
						<Typography
							variant="subtitle2"
							className="errorDetails__sectionTitle"
							sx={{ mb: 2, fontWeight: 500 }}
						>
							{translate('errorDetails.systemInfo')}
						</Typography>
						<List dense className="errorDetails__list">
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.browser')}
									secondary={`${errorContext.systemInfo.browser} ${errorContext.systemInfo.browserVersion}`}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.os')}
									secondary={errorContext.systemInfo.os}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.device')}
									secondary={errorContext.systemInfo.deviceType}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.screen')}
									secondary={errorContext.systemInfo.screenResolution}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.viewport')}
									secondary={errorContext.systemInfo.viewportSize}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.language')}
									secondary={errorContext.systemInfo.language}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.timezone')}
									secondary={errorContext.systemInfo.timezone}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							<ListItem>
								<ListItemText
									primary={translate('errorDetails.online')}
									secondary={
										errorContext.systemInfo.online
											? translate('errorDetails.yes')
											: translate('errorDetails.no')
									}
									primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
									secondaryTypographyProps={{ color: 'text.primary' }}
								/>
							</ListItem>
							{errorContext.systemInfo.memory && 
							errorContext.systemInfo.memory.used !== undefined &&
							errorContext.systemInfo.memory.limit !== undefined && (
								<ListItem>
									<ListItemText
										primary={translate('errorDetails.memory')}
										secondary={`${bytesToMB(errorContext.systemInfo.memory.used)}MB / ${bytesToMB(errorContext.systemInfo.memory.limit)}MB`}
										primaryTypographyProps={{ fontWeight: 500, color: 'text.secondary' }}
										secondaryTypographyProps={{ color: 'text.primary' }}
									/>
								</ListItem>
							)}
						</List>
					</Box>

					{errorContext.errorStack && (
						<Box className="errorDetails__section" sx={{ mb: 3 }}>
							<Typography
								variant="subtitle2"
								className="errorDetails__sectionTitle"
								sx={{ mb: 2, fontWeight: 500 }}
							>
								{translate('errorDetails.stackTrace')}
							</Typography>
							<Paper
								variant="outlined"
								className="errorDetails__stackTrace"
								sx={{
									p: 2,
									bgcolor: 'action.hover',
									fontFamily: 'monospace',
									fontSize: '0.75rem',
									overflowX: 'auto',
									whiteSpace: 'pre-wrap',
									wordWrap: 'break-word'
								}}
							>
								{errorContext.errorStack}
							</Paper>
						</Box>
					)}

					{errorContext.requestHistory &&
						errorContext.requestHistory.length > 0 && (
							<Box className="errorDetails__section">
								<Typography
									variant="subtitle2"
									className="errorDetails__sectionTitle"
									sx={{ mb: 2, fontWeight: 500 }}
								>
									{translate('errorDetails.recentRequests')}
								</Typography>
								<List dense className="errorDetails__requestList">
									{errorContext.requestHistory.map((req, idx) => (
										<ListItem key={idx}>
											<ListItemText
												primary={
													<Box
														component="code"
														sx={{
															fontFamily: 'monospace',
															fontSize: '0.75rem',
															display: 'block',
															p: 1,
															bgcolor: 'action.hover',
															borderRadius: 0.5
														}}
													>
														{req.method || 'GET'} {req.url} -{' '}
														{req.status || 'pending'}
													</Box>
												}
											/>
										</ListItem>
									))}
								</List>
							</Box>
						)}
				</Box>
			</Collapse>

			<Divider sx={{ my: 2 }} />

			<Typography
				variant="body2"
				className="errorDetails__supportText"
				sx={{ color: 'text.secondary', lineHeight: 1.5 }}
			>
				{translate('errorDetails.supportMessage')}
			</Typography>
		</Paper>
	);
};
