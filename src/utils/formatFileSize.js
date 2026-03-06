export const formatFileSize = bytes => {
	if (!bytes || bytes === 0) return '0kb'

	const kb = bytes / 1024
	const mb = kb / 1024
	const gb = mb / 1024

	if (gb >= 1) {
		return `${gb.toFixed(1)}gb`
	}

	if (mb >= 1) {
		return `${mb.toFixed(1)}mb`
	}

	return `${kb.toFixed(1)}kb`
}
