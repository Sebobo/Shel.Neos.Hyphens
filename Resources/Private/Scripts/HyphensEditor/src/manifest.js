import manifest from '@neos-project/neos-ui-extensibility';
import initializeRichtextToolbarRegistry from './manifest.richtextToolbar';
import { initializeConfigRegistry, CKEDITOR_TOOLBAR_ENABLED } from './manifest.config';
import { getCharacters } from './characters';

manifest('Shel.Neos:HyphenEditor', {}, (globalRegistry, { frontendConfiguration }) => {
    const ckEditorRegistry = globalRegistry.get('ckEditor5');
    const editorConfig = frontendConfiguration['Shel.Neos:HyphensEditor'];
    const characters = getCharacters(editorConfig);

    // Add buttons to ckeditor toolbar for CKEditor version 47 and higher which is enabled in Neos 9.1+
    if (!CKEDITOR_TOOLBAR_ENABLED) {
        initializeRichtextToolbarRegistry(ckEditorRegistry, characters);
    }
    initializeConfigRegistry(ckEditorRegistry, editorConfig, characters, globalRegistry.get('i18n'));
});
