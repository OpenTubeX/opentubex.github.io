export function escapeXml(text: string): string {
	const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
	return text.replace(/[&<>"']/g, (char) => entities[char]!);
}
