// Neos.Ui 8.3 -> 9.0 compatible import
import { ViewRange, ButtonView } from 'ckeditor5-exports';

import InsertCharacterCommand from '../commands/insertCharacter';
import './specialCharacters.css';
import { CKEDITOR_TOOLBAR_ENABLED } from '../manifest.config';
import { isSvgIcon } from '../characters';

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function SpecialCharactersFactory(config, characters, i18nRegistry) {
    const markedCharacters = characters.filter(({ markInBackend }) => markInBackend);
    const classNames = new Map(markedCharacters.map(({ character, className }) => [character, className]));
    const markedCharactersPattern = new RegExp(
        `(${markedCharacters.map(({ character }) => escapeRegExp(character)).join('|')})`,
        'u',
    );

    return function SpecialCharacters(editor) {
        characters.forEach(({ commandName, character }) => {
            editor.commands.add(commandName, InsertCharacterCommand(editor, character));
        });

        if (config.shortcut && editor.commands.get('insertShyEntity')) {
            editor.keystrokes.set(config.shortcut, 'insertShyEntity');
        }

        const enabledKeys = editor.config.get('shelSpecialCharacters.enabledKeys') || [];
        characters
            .filter(({ key, shortcut }) => shortcut && enabledKeys.includes(key))
            .forEach(({ commandName, shortcut }) => editor.keystrokes.set(shortcut, commandName));

        // Add buttons to ckeditor toolbar for CKEditor version 47 and higher which is enabled in Neos 9.1+
        if (CKEDITOR_TOOLBAR_ENABLED) {
            characters.forEach(({ commandName, character, icon, label }) => {
                editor.ui.componentFactory.add(commandName, () => {
                    const buttonView = new ButtonView();
                    const translatedLabel = i18nRegistry.translate(label);

                    // The CKEditor toolbar only supports SVG icons, so other icons fall back to the character as text
                    buttonView.set(
                        isSvgIcon(icon)
                            ? { label: translatedLabel, withText: false, tooltip: true, icon }
                            : { label: character, withText: true, tooltip: translatedLabel },
                    );

                    // Execute the command when button is clicked
                    buttonView.on('execute', () => {
                        editor.execute(commandName);
                        editor.editing.view.focus();
                    });

                    return buttonView;
                });
            });
        }

        if (markedCharacters.length === 0) {
            return;
        }

        editor.conversion.for('editingDowncast').add((dispatcher) => {
            dispatcher.on(
                'insert:$text',
                (evt, data, conversionApi) => {
                    // Here should be an `if` that would check whether the feature's command is enabled.
                    if (!conversionApi.consumable.consume(data.item, 'insert')) {
                        return;
                    }

                    const viewWriter = conversionApi.writer;

                    let modelPosition = data.range.start;
                    let viewPosition = conversionApi.mapper.toViewPosition(modelPosition);

                    const dataChunks = data.item.data.split(markedCharactersPattern);

                    for (let i = 0; i < dataChunks.length; i++) {
                        const chunk = dataChunks[i];

                        if (chunk === '') {
                            continue;
                        }

                        viewWriter.insert(viewPosition, viewWriter.createText(chunk));

                        // Wrap special characters with spans and matching classes for styling
                        if (classNames.has(chunk)) {
                            const viewSpaceSpan = viewWriter.createAttributeElement('span', {
                                class: classNames.get(chunk),
                            });
                            const modelWrapRange = new ViewRange(
                                modelPosition,
                                modelPosition.getShiftedBy(chunk.length),
                            );
                            const viewWrapRange = conversionApi.mapper.toViewRange(modelWrapRange);

                            viewWriter.wrap(viewWrapRange, viewSpaceSpan);
                        }

                        // Need to recalculate `viewPosition` after every inserted item.
                        modelPosition = modelPosition.getShiftedBy(chunk.length);
                        viewPosition = conversionApi.mapper.toViewPosition(modelPosition);
                    }
                },
                { priority: 'high' },
            );
        });
    };
}

export default SpecialCharactersFactory;
