const LEGACY_EDITOR_OPTIONS = {
    shy: 'hyphens',
    nbsp: 'nbsp',
};

// Built-in characters keep their previous class so existing backend styles still apply
const toClassName = (key) =>
    ['special-char', `special-char--${key}`, ...(key in LEGACY_EDITOR_OPTIONS ? [key] : [])].join(' ');

const toCommandName = (key) => `insert${key.charAt(0).toUpperCase()}${key.slice(1)}Entity`;

export const getCharacters = (config) =>
    Object.entries((config && config.characters) || {})
        .filter(([, definition]) => definition)
        .reduce((characters, [key, definition]) => {
            const codePoint = parseInt(String(definition.character), 16);
            if (Number.isNaN(codePoint)) {
                console.error(`Shel.Neos.Hyphens: "${definition.character}" of character "${key}" is no hex code`);
                return characters;
            }
            characters.push({
                key,
                character: String.fromCodePoint(codePoint),
                icon: definition.icon,
                label: definition.label || key,
                markInBackend: Boolean(definition.markInBackend),
                shortcut: definition.shortcut || null,
                commandName: toCommandName(key),
                className: toClassName(key),
            });
            return characters;
        }, []);

export const isCharacterEnabled = (editorOptions, key) => {
    if (!editorOptions) {
        return false;
    }
    if (editorOptions.specialCharacters && editorOptions.specialCharacters[key]) {
        return true;
    }
    return Boolean(LEGACY_EDITOR_OPTIONS[key] && editorOptions[LEGACY_EDITOR_OPTIONS[key]]);
};

export const isSvgIcon = (icon) => typeof icon === 'string' && icon.trim().startsWith('<svg');
