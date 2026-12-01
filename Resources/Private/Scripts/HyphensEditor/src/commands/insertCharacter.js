export default function InsertCharacterCommand(editor, character) {
    return {
        execute: () => {
            editor.model.change((writer) => {
                const selection = editor.model.document.selection;
                // Keep formatting like bold at the cursor, otherwise the surrounding tag gets split
                writer.insertText(character, selection.getAttributes(), selection.getFirstPosition());
            });
        },
    };
}
