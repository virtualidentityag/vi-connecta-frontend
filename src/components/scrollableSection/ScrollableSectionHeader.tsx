import React, { ReactNode } from 'react';

type ScrollableSectionHeaderProps = {
	children: ReactNode;
};

export const ScrollableSectionHeader = ({
	children
}: ScrollableSectionHeaderProps) => {
	return <>{children}</>;
};
