import { useEffect } from 'react';

interface KeyboardShortcutOptions {
    onLike?: () => void;
    onComment?: () => void;
    onReply?: () => void;
    disabled?: boolean;
}

export function useKeyboardShortcuts({
    onLike,
    onComment,
    onReply,
    disabled = false
}: KeyboardShortcutOptions) {
    useEffect(() => {
        if (disabled) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            // Only trigger shortcuts when not typing in an input
            const target = event.target as HTMLElement;
            const isTyping = target.tagName === 'INPUT' || 
                            target.tagName === 'TEXTAREA' || 
                            target.contentEditable === 'true';

            if (isTyping) return;

            // Prevent shortcuts if modifier keys are pressed
            if (event.ctrlKey || event.metaKey || event.altKey) return;

            switch (event.key.toLowerCase()) {
                case 'l':
                    event.preventDefault();
                    onLike?.();
                    break;
                case 'c':
                    event.preventDefault();
                    onComment?.();
                    break;
                case 'r':
                    event.preventDefault();
                    onReply?.();
                    break;
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onLike, onComment, onReply, disabled]);
}