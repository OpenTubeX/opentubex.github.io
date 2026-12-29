/**
 * Turns GitHub alert blockquotes (`> [!NOTE]`) into `<blockquote data-alert="note">`.
 * Inspired by OpenTubeX's in-app changelog renderer; remark-native for Astro.
 */
export default function remarkGithubAlerts() {
	return (tree) => {
		for (const node of tree.children) {
			const paragraph = node.type === 'blockquote' ? node.children[0] : undefined;
			const text = paragraph?.type === 'paragraph' ? paragraph.children[0] : undefined;
			const match = text?.type === 'text' && /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*([^\n]*)(?:\n|$)/i.exec(text.value);
			if (!match) continue;

			text.value = [match[2], text.value.slice(match[0].length)].filter(Boolean).join('\n');
			if (!text.value.trim()) paragraph.children.shift();
			if (!paragraph.children.length) node.children.shift();
			node.data = { hProperties: { 'data-alert': match[1].toLowerCase() } };
		}
	};
}
