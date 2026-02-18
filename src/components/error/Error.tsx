import React, { useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Box, Container, Typography, Stack } from '@mui/material';
import Icon400 from '../../resources/img/illustrations/bad-request.svg?react';
import Icon401 from '../../resources/img/illustrations/unauthorized.svg?react';
import Icon404 from '../../resources/img/illustrations/not-found.svg?react';
import Icon500 from '../../resources/img/illustrations/internal-server-error.svg?react';
import { Button, BUTTON_TYPES } from '../button/Button';
import useTenantTheming from '../../utils/useTenantTheming';
import '../../resources/styles/styles.scss';
import './error.styles.scss';
import { useTranslation } from 'react-i18next';
import { LocaleSwitch } from '../localeSwitch/LocaleSwitch';
import { useAppConfig } from '../../hooks/useAppConfig';
import { LocaleProvider, AppConfigProvider } from '../../globalState';
import { AppConfigInterface } from '../../globalState/interfaces';
import { useResponsive } from '../../hooks/useResponsive';
import { MENUPLACEMENT_BOTTOM_LEFT } from '../select/SelectDropdown';
import { ErrorDetails } from '../errorDetails/ErrorDetails';
import { getSystemInfo, ErrorContextInfo } from '../../utils/errorContext';
import { requestCollector } from '../../utils/requestCollector';

const getStatusCode = () => {
	const errorRoot = document.getElementById('errorRoot');
	return errorRoot?.dataset?.errortype;
};

type ErrorProps = {
	config: AppConfigInterface;
};

export const Error = ({ config }: ErrorProps) => (
	<AppConfigProvider config={config}>
		<LocaleProvider>
			<ErrorContent />
		</LocaleProvider>
	</AppConfigProvider>
);

export const ErrorContent = () => {
	const { t: translate } = useTranslation();
	useTenantTheming();
	const settings = useAppConfig();
	const statusCode = getStatusCode();
	const { fromL } = useResponsive();
	const correlationId = useMemo(
		() => new URLSearchParams(window.location.search).get('correlationId') || uuidv4(),
		[]
	);

	const errorContext = useMemo<ErrorContextInfo>(() => {
		const systemInfo = getSystemInfo();
		const requestHistory = requestCollector.get();

		return {
			systemInfo,
			correlationId,
			errorType: `HTTP ${statusCode}`,
			errorMessage: translate(`error.statusCodes.${statusCode}.description`),
			requestHistory
		};
	}, [correlationId, statusCode, translate]);

	const buttonHandle = () => {
		document.location.href = settings.urls.toLogin;
	};

	const handleRetry = () => {
		window.location.reload();
	};

	let Icon;
	let type;
	switch (statusCode) {
		case '400':
			Icon = Icon400;
			type = 'error';
			break;
		case '401':
			Icon = Icon401;
			type = 'warning';
			break;
		case '404':
			Icon = Icon404;
			type = 'warning';
			break;
		case '500':
			Icon = Icon500;
			type = 'error';
			break;
	}

	return (
		<Box
			className={`errorPage errorPage--${type}`}
			sx={{
				minHeight: '100vh',
				display: 'flex',
				flexDirection: 'column',
				bgcolor: 'background.default'
			}}
		>
			<Box
				component="header"
				className={`errorPage__header ${!fromL ? 'mobile' : ''}`}
				sx={{
					display: 'flex',
					justifyContent: 'flex-end',
					p: fromL ? 3 : 2
				}}
			>
				<LocaleSwitch menuPlacement={MENUPLACEMENT_BOTTOM_LEFT} />
			</Box>
			
			<Container
				maxWidth="lg"
				sx={{
					flex: 1,
					display: 'flex',
					flexDirection: { xs: 'column', lg: 'row' },
					alignItems: 'center',
					justifyContent: 'center',
					py: { xs: 3, lg: 4 },
					gap: { xs: 3, lg: 6 }
				}}
			>
				<Box
					className="errorPage__illustrationWrapper"
					sx={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						width: { xs: 280, md: 450, lg: 'auto' },
						height: { xs: 280, md: 450, lg: 'auto' },
						maxWidth: 650,
						maxHeight: 650,
						borderRadius: '50%',
						bgcolor: 'action.hover',
						p: 3
					}}
				>
					<Icon
						className="errorPage__illustration"
						aria-hidden="true"
					/>
				</Box>
				
				<Box
					className="errorPage__content"
					sx={{
						textAlign: { xs: 'center', lg: 'left' },
						maxWidth: { xs: '100%', md: 650, lg: 'calc(50vw - 168px)' }
					}}
				>
					<Typography
						variant="h1"
						component="h1"
						className="errorPage__headline"
						sx={{
							fontSize: { xs: '2rem', lg: '2.5rem' },
							fontWeight: 500,
							mb: 1.5
						}}
					>
						{translate(`error.statusCodes.${statusCode}.headline`)}
					</Typography>
					
					<Typography
						variant="body1"
						className="errorPage__infoText"
						sx={{
							fontSize: '1.25rem',
							lineHeight: 1.75,
							mb: 3
						}}
						dangerouslySetInnerHTML={{
							__html: translate(
								`error.statusCodes.${statusCode}.description`
							)
						}}
					/>
					
					<Stack
						direction={{ xs: 'column', sm: 'row' }}
						spacing={1}
						sx={{
							justifyContent: { xs: 'center', lg: 'flex-start' },
							mb: 3
						}}
					>
						{(statusCode === '400' || statusCode === '500') && (
							<Button
								className="errorPage__button"
								buttonHandle={handleRetry}
								item={{
									type: BUTTON_TYPES.PRIMARY,
									label: translate('error.retry')
								}}
							/>
						)}
						{statusCode !== '400' && (
							<Button
								className="errorPage__button"
								buttonHandle={buttonHandle}
								item={{
									type: statusCode === '500' ? BUTTON_TYPES.SECONDARY : BUTTON_TYPES.PRIMARY,
									label: translate('error.login')
								}}
							/>
						)}
					</Stack>
					
					<ErrorDetails errorContext={errorContext} />
				</Box>
			</Container>
		</Box>
	);
};
