import SpecialCharactersFactory from './plugins/specialCharacters';
import { isCharacterEnabled } from './characters';

/* global CKEDITOR_VERSION */

// CKEditor toolbar support is available in Neos with CKEditor version 47 or higher
export const CKEDITOR_TOOLBAR_ENABLED = parseInt(CKEDITOR_VERSION) >= 47;

const addPlugin =
    (Plugin, characters) =>
    (ckEditorConfiguration, { editorOptions }) => {
        const enabledCharacters = characters.filter(({ key }) => isCharacterEnabled(editorOptions, key));
        if (enabledCharacters.length > 0) {
            ckEditorConfiguration.plugins = ckEditorConfiguration.plugins || [];
            ckEditorConfiguration.plugins.push(Plugin);
            ckEditorConfiguration.shelSpecialCharacters = {
                enabledKeys: enabledCharacters.map(({ key }) => key),
            };

            // Add buttons to ckeditor toolbar for CKEditor version 47 and higher which is enabled in Neos 9.1+
            if (CKEDITOR_TOOLBAR_ENABLED) {
                ckEditorConfiguration.toolbar.items.push('|');
                enabledCharacters.forEach(({ commandName }) => ckEditorConfiguration.toolbar.items.push(commandName));
            }
        }
        return ckEditorConfiguration;
    };

export const initializeConfigRegistry = (ckEditorRegistry, editorConfig, characters, i18nRegistry) => {
    const config = ckEditorRegistry.get('config');

    const SpecialCharactersPlugin = SpecialCharactersFactory(editorConfig, characters, i18nRegistry);
    config.set('hyphens', addPlugin(SpecialCharactersPlugin, characters));

    return config;
};
