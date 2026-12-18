Pinboard Pin Web Extension for Firefox
--------------------------------------

> **This project is retired.** Version 0.5.1 is the final release. It stays available on [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/pinboard-pin/) for as long as it works, but there will be no further updates, security fixes or support. Developers are welcome to [fork it](#forking).

Pinboard Pin is a web extension for pinning pages on [Pinboard](https://pinboard.in) with Firefox.

Pinboard is a fast, no-nonsense bookmarking site for people who value privacy and speed. Note that while the Pinboard Pin extension is provided by its author as free and open source software, Pinboard is a separate, paid service and you need to sign up for an account in order to use it. The author of Pinboard Pin is not affiliated with the provider of the Pinboard service. For any questions regarding the Pinboard service itself, please contact the Pinboard support.

This extension pretty much replicates the functionality of the [Pinboard Plus](https://github.com/clvrobj/Pinboard-Plus) extension that has been created for the Chrome browser, but it has been rewritten from scratch to support Firefox using the [Angular](https://angular.dev/) framework instead of a mix of the older [AngularJS](https://angularjs.org/), [jQuery](https://jquery.com/) and [Underscore](http://underscorejs.org/) libraries used by Pinboard Plus. This rewrite was also intended as a proof-of-concept that Angular is a viable platform for building web extensions.

The current version has been tested with Firefox 149 for Windows and Linux.

Features
--------

* Icon that changes its color to show whether the current page has been bookmarked in Pinboard.
* Save a new bookmark for the current page in Pinboard, adding description and tags in a popup dialog.
* Update and delete the bookmark for the current page in Pinboard from the popup.
* Automatic creation of a description from a selected text on the page or using an existing meta tag on the page.
* Enter or update tags using automatic suggestions in the popup dialog.
* Use a keyboard shortcut (Alt + Shift + P) to open the popup dialog. This can be changed in Firefox by navigating to about:addons, clicking the gear icon at the top of the page, and selecting "Manage Extension Shortcuts" at the bottom of the menu.
* Use the context menu to open the popup dialog for the current page or to quickly save any link on the page.
* Configurable dark mode for the popup dialog.

Some Screenshots
----------------

Saving a page with Pinboard Pin:

![Saving a page - light mode](screenshots/pinboard-pin-light.png?raw=true)

Changing the Pinboard Pin settings:

![Settings - light mode](screenshots/pinboard-pin-settings.png?raw=true)

Pinboard Pin also supports dark mode:

![Saving a page - dark mode](screenshots/pinboard-pin-dark.png?raw=true)

Installation
------------

You can install the extension using the [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/pinboard-pin/) page.

Notes
-----

Note that you must explicitly enable the option for displaying whether the page has already been saved on Pinboard, because this will send the URL of the page to the Pinboard server for every page. Therefore this feature is also automatically disabled in "incognito mode".

Also note that if you are using the Privacy Badger extension and Pinboard Pin shows an error when accessing Pinboard, make sure that the domain pinboard.in is not blocked in the filter settings of Privacy Badger, or simply put in on the whitelist of Privacy Badger.

Development
-----------

* Follow the instructions outlined in [DEVELOP.md](https://github.com/cito/Pinboard-Pin/blob/main/DEVELOP.md) if you want to build this extension on your own or run it in development mode.
* Read my blog post [Web Extensions made with Angular](https://cito.github.io/blog/web-ext-with-angular/) to learn more about how and why this extension has been created.

Forking
-------

This repository is archived, so issues and pull requests are closed. If you want to continue the development, you are welcome to fork the project under the terms of the [Mozilla Public License 2.0](LICENSE). Please note:

* Publish your fork as a separate add-on, with its own name and its own add-on ID (`browser_specific_settings.gecko.id` in [src/manifest.json](src/manifest.json)). You may keep the icon, but a different one helps users to tell the add-ons apart.
* The existing Mozilla Add-ons listing will not be transferred, and no co-maintainers will be added. This protects existing users, because whoever controls the listing can send updates to all of them.
* Forks are independent projects. They are not reviewed or endorsed by the author of Pinboard Pin.

[DEVELOP.md](DEVELOP.md) lists known issues and ideas for future development.

Disclaimer
----------

This project is an independent client for the Pinboard API and is not affiliated with, endorsed by, or supported by [Pinboard](https://pinboard.in). If the Pinboard API is slow or unavailable, this extension may also be slow or may not work. Please check the service status first.

See Also
--------

* [Pinboard Archive](https://github.com/Cito/Pinboard-Archive) - A tool for making your Pinboard bookmark export searchable and filterable, without needing the Pinboard service.

Author
------

* [Christoph Zwerschke](https://github.com/cito)
