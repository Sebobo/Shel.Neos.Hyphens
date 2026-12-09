# Hyphens CKEditor5 plugin for Neos CMS

[![Latest Stable Version](https://poser.pugx.org/shel/neos-hyphens/v/stable)](https://packagist.org/packages/shel/neos-hyphens)
[![Total Downloads](https://poser.pugx.org/shel/neos-hyphens/downloads)](https://packagist.org/packages/shel/neos-hyphens)
[![License](https://poser.pugx.org/shel/neos-hyphens/license)](https://packagist.org/packages/shel/neos-hyphens)

## Introduction

This package provides buttons to insert soft hyphens, non-breaking spaces and any other configured special character
for the inline editor in Neos CMS.

Many browsers support some kind of hyphenation via CSS, but it doesn't work reliably on all systems
and not with all languages. See the [CanIuse](https://caniuse.com/#feat=css-hyphens) table for details.

Therefore this package provides a manual way to insert them. You should be careful with using the
CSS-based hyphenation in combination with the manual hyphens as results can be unexpected.

It's compatible with Neos CMS 4.3, 5, 7 and 8 but only the active Neos LTS versions receive new bug fixes.

## Example

In the backend, this plugin will add the option to add soft hyphens. They will look like this while editing:

![Visible hyphens while editing](Documentation/neos-backend-hyphens.jpg)

And in the frontend will convert this:

![Unwanted hyphenation without soft hyphens](Documentation/neos-frontend-before.jpg)

Into this:

![Expected hyphenation](Documentation/neos-frontend-after.jpg)

And in action:

![Expected hyphenation](Documentation/example.gif)

## Advantages

* Your editors gain control over word breaks.
* Stores the special character in the database with their UTF8 representation, which the browser interprets as `&shy;`.
* You don't need other characters which you replace with correct characters in the frontend.
* Should work fine with Elasticsearch and other search engines.

### Planned features

See [enhancement issue list](https://github.com/Sebobo/Shel.Neos.Hyphens/issues?utf8=✓&q=is%3Aissue+label%3Aenhancement+).

## Installation

Run this in your site package

```bash
composer require --no-update shel/neos-hyphens
```

Then run `composer update` in your project directory.

## How to use

### Hyphen

Enable it for a node with editable text like this:

```yaml
'Neos.NodeTypes:Text':
  properties:
    text:
      ui:
        inline:
          editorOptions:
            hyphens: true
```

This will add a new button to insert a soft hyphen. As an alternative, you can use the shortcut `Ctrl + Shift + -` to add a new soft hyphen. To change the shortcut keys, have a look at the [Settings.yaml](Configuration/Settings.yaml#L12) file.

### Non-breaking space

Enable it for a node with editable text like this:

```yaml
'Neos.NodeTypes:Text':
  properties:
    text:
      ui:
        inline:
          editorOptions:
            nbsp: true
```

This will add a new button to insert a non-breaking space.

### Custom characters

Every button is defined in the setting `characters`. Soft hyphen (`shy`) and non-breaking space (`nbsp`) are
configured there by default, and you can add your own, for example an em dash:

```yaml
Neos:
  Neos:
    Ui:
      frontendConfiguration:
        'Shel.Neos:HyphensEditor':
          characters:
            emDash:
              character: '2014'
              icon: 'minus'
              label: 'Vendor.Site:Main:insertEmDash'
              markInBackend: false
              shortcut: [ 'Ctrl', 'Shift', 69 ]
```

| Option          | Description                                                                                       |
|-----------------|---------------------------------------------------------------------------------------------------|
| `character`     | Unicode code point as hex string, e.g. `'2014'`. Quote it, so YAML keeps leading zeros            |
| `icon`          | Inline SVG string or a Font Awesome icon name. The Neos 9.1 toolbar only shows SVGs and displays the character itself for icon names |
| `label`         | Tooltip, either a translation id or plain text                                                    |
| `markInBackend` | Highlights the character while editing, see [styling](#special-character-styling-in-the-backend) |
| `shortcut`      | Optional keyboard shortcut in CKEditor keystroke format                                           |

Set an entry to `null` to remove a character.

Enable characters for a node with editable text like this:

```yaml
'Neos.NodeTypes:Text':
  properties:
    text:
      ui:
        inline:
          editorOptions:
            specialCharacters:
              shy: true
              emDash: true
```

`hyphens: true` and `nbsp: true` keep working as shorthand for `specialCharacters.shy` and `specialCharacters.nbsp`.

## Customization

### Special character styling in the backend

Characters with `markInBackend: true` are wrapped in a `span` with the classes `special-char` and
`special-char--<key>` while editing, e.g. `special-char--emDash`. Soft hyphen and non-breaking space additionally
keep their classes `shy` and `nbsp`.

You can provide your own styling by referencing your own stylesheet.
See the file `Override.Page.fusion` on how the default styling is included.

You can either override the configuration from your own package and just use your stylesheet
or you can add yours and use both.

## Contributions

Contributions are very welcome!

Please create detailed issues and PRs.

**If you use this package and want to support or speed up it's development, [get in touch with me](mailto:hyphens@helzle.it).**

Or you can also support me directly via [patreon](https://www.patreon.com/shelzle).

## License

See [License](./LICENSE.txt)
