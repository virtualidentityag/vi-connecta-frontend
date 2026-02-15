type Placeholders = {
	[key: string]: string;
};

export const parsePlaceholderString = (
	origin: string,
	placeholders: Placeholders
) => {
	let target = origin;
	for (const key in placeholders) {
		if (!Object.prototype.hasOwnProperty.call(placeholders, key)) {
			return;
		}
		target = target.replace(
			new RegExp('\\{' + key + '\\}', 'gm'),
			placeholders[key]
		);
	}
	return target;
};
