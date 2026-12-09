import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Button, IconButton } from '@neos-project/react-ui-components';
import { neos } from '@neos-project/neos-ui-decorators';

import style from './editorButton.module.css';
import { isCharacterEnabled, isSvgIcon } from './characters';

const BUTTON_PROPS = [
    'formattingRule',
    'inlineEditorOptions',
    'i18nRegistry',
    'tooltip',
    'isActive',
    'label',
    'executeCommand',
    'formattingUnderCursor',
    'icon',
];

const mapGlobalRegistryToProps = neos((globalRegistry) => ({
    i18nRegistry: globalRegistry.get('i18n'),
}));

class SpecialCharacterButtonComponent extends PureComponent {
    static propTypes = {
        i18nRegistry: PropTypes.object,
        tooltip: PropTypes.string,
        icon: PropTypes.string,
    };

    render() {
        const finalProps = Object.keys(this.props).reduce((carry, key) => {
            if (BUTTON_PROPS.indexOf(key) === -1) carry[key] = this.props[key];
            return carry;
        }, {});
        const title = this.props.i18nRegistry.translate(this.props.tooltip);

        if (!isSvgIcon(this.props.icon)) {
            return (
                <IconButton
                    {...finalProps}
                    icon={this.props.icon}
                    isActive={Boolean(this.props.isActive)}
                    title={title}
                />
            );
        }

        return (
            <Button
                {...finalProps}
                isActive={Boolean(this.props.isActive)}
                className={style.btnWithoutPadding}
                title={title}
            >
                <span className={style.icon} dangerouslySetInnerHTML={{ __html: this.props.icon }} />
            </Button>
        );
    }
}

//
// Modify richtext editing toolbar registry
//
export default (ckEditorRegistry, characters) => {
    const richtextToolbar = ckEditorRegistry.get('richtextToolbar');

    characters.forEach(({ key, commandName, icon, label }) => {
        richtextToolbar.set(key, {
            commandName,
            component: mapGlobalRegistryToProps(SpecialCharacterButtonComponent),
            callbackPropName: 'onClick',
            style: 'transparent',
            hoverStyle: 'brand',
            tooltip: label,
            icon,
            isVisible: (editorOptions) => isCharacterEnabled(editorOptions, key),
        });
    });

    return richtextToolbar;
};
