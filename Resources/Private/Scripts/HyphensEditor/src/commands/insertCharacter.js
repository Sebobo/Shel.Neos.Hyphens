export default function InsertCharacterCommand(editor, character) {
    return {
        execute: () => {
            editor.model.change((writer) => {
                const insertPosition = editor.model.document.selection.getFirstPosition();
                writer.insertText(character, insertPosition);
            });
        },
    };
}
