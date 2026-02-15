import * as React from 'react';
import {
	AnonymousConversationFinishedProvider,
	AnonymousEnquiryAcceptedProvider,
	ConsultantListProvider,
	ConsultingTypesProvider,
	NotificationsProvider,
	UpdateSessionListProvider,
	UserDataProvider,
	WebsocketConnectionDeactivatedProvider,
	RocketChatGlobalSettingsProvider,
	AnonymousConversationStartedProvider,
	SessionsDataProvider,
	ModalProvider,
	AgencySpecificProvider
} from '.';

function ProviderComposer({ contexts, children }) {
	return contexts.reduceRight(
		(children, parent) =>
			React.cloneElement(parent, {
				children: children
			}),
		children
	);
}

function ContextProvider({ children }) {
	return (
		<ProviderComposer
			contexts={[
				<AnonymousEnquiryAcceptedProvider key="anonymousEnquiryAccepted" />,
				<AnonymousConversationStartedProvider key="anonymousConversationStarted" />,
				<ConsultantListProvider key="consultantList" />,
				<ConsultingTypesProvider key="consultingTypes" />,
				<NotificationsProvider key="notifications" />,
				<UpdateSessionListProvider key="updateSessionList" />,
				<UserDataProvider key="userData" />,
				<AgencySpecificProvider key="agencySpecific" />,
				<AnonymousConversationFinishedProvider key="anonymousConversationFinished" />,
				<WebsocketConnectionDeactivatedProvider key="websocketConnectionDeactivated" />,
				<SessionsDataProvider key="sessionsData" />,
				<RocketChatGlobalSettingsProvider key="rocketChatGlobalSettings" />,
				<ModalProvider key="modal" />
			]}
		>
			{children}
		</ProviderComposer>
	);
}

export { ContextProvider };
