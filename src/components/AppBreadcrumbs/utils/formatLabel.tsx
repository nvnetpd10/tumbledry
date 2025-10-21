export default function formatLabel(input: string): string {
    return input
        .split(/[-_\s]+/)
        .map(word => {
            const lower = word.toLowerCase();
            return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join(' ');
};