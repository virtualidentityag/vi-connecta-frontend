import React, { ReactNode } from 'react';

type ScrollableSectionFooterProps = {
	children: ReactNode;
};

export const ScrollableSectionFooter = ({
	children
}: ScrollableSectionFooterProps) => {
	return <>{children}</>;
};
