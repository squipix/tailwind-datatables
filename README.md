# Squipix Laravel Tailwind DataTables Package

[![GitHub Workflow Status][badge_build]][link-github-status]
[![Coverage Status][badge_coverage]][link-github-status]
[![SensioLabs Insight][badge_insight]][link-insight]
[![GitHub Issues][badge_issues]][link-github-issues]

[![Packagist][badge_package]][link-packagist]
[![Packagist Release][badge_release]][link-packagist]
[![Packagist Downloads][badge_downloads]][link-packagist]

## Quick Start Guides

For installation and detailed usage steps, please review the following guides:

* [Laravel Breeze Livewire Stack Setup](docs/en/setup-livewire.md)
* [Laravel Breeze Vue.js Stack Setup](docs/en/setup-vue.md)
* [Basic Usage and Configuration](docs/en/basic-usage.md)
* [Column Customization Examples](docs/en/column-customization.md)

You can follow these documents to better understand your package

A fully customizable package that seamlessly integrates the full power of Yajra DataTables with the modern Tailwind CSS and Alpine.js interface into your Laravel projects. Easily manage everything from server-side processing to rich column customization.


## Features

* **Seamless Integration:** Provides all core Yajra DataTables features (server-side processing, searching, pagination, sorting, buttons) with Tailwind CSS and Alpine.js.
* **Reusability:** A Composer package that can be easily integrated into Laravel projects.
* **Customizability:** Easily adapts to your own Tailwind configurations and theme colors.
* **Performance:** Maintains performance by preserving the existing Yajra infrastructure.
* **Backward Compatibility:** Easy and secure updates with versioning compliant with SemVer rules.
* **Easy Getting Started Experience:** Quickly start using with quick start guides and clear examples.
* **Rich Column Customization:** Easily apply visual enhancements like date formats, status badges, text truncation, and more.

## Installation and Usage

To add the package to your Laravel project via Composer:

```bash
composer require squipix/tailwind-datatables
```

### Configuration

You can publish the configuration file to modify the package's default settings:

```bash
php artisan vendor:publish --tag=squipix-tailwind-datatables-config
```

This command will copy the config/squipix-tailwind-datatables.php file to your project.

### Asset Publishing (If Needed)

To publish the package's CSS files to your project's resources/css directory (to include in your own Tailwind pipeline):

```bash
php artisan vendor:publish --tag=tailwind-datatables-css
```
This command will copy the published CSS files under resources/css. You will need to import these files in your own resources/css/app.css file. A separate publishing command is not required for JavaScript files; they can be imported directly from the vendor directory.
## Example Projects
You can examine our ready-to-use example projects to see how the package works with Livewire and Vue.js stacks. These projects are full-fledged Laravel applications demonstrating the installation and basic usage of the package.
### Running Example Projects

Each example project manages its own dependencies and database. 

1.  **Clone the Main Package:**
    ```bash
    git clone https://github.com/squipix/tailwind-datatables.git
    cd tailwind-datatables
    ```
2.  **Run the Vue.js Example:**
    ```bash
    cd examples/vue
    composer install         # Install dependencies (automatically links main package)
    npm install              # Install frontend dependencies
    cp .env.example .env     # Create .env file
    php artisan key:generate
    php artisan migrate:fresh --seed # Create database and seed data
    npm run dev              # Start Vite development server
    php artisan serve        # Start Laravel development server
    # Open http://localhost:8000/posts in your browser (or login)
    ```
3.  **Run the Livewire example:**
    ```bash
    cd ../livewire
    composer install
    npm install
    cp .env.example .env
    php artisan key:generate
    php artisan migrate:fresh --seed
    npm run dev
    php artisan serve
    # Open your Livewire page in the browser
    ```

## Contributing

Bug reports, feature requests, and code contributions are welcome. Please refer to the [Contributing Guide](CONTRIBUTING.md).

## License

The Squipix Laravel Tailwind DataTables package is released under the MIT License.



## Credits

Inspired by [Stripe's idempotency implementation](https://stripe.com/docs/api/idempotent_requests).

- [SQUIPIX][link-author]
- [gorlabs][link-gorlabs]
- [All Contributors][link-contributors]

## Support

For issues, questions, or contributions, please visit the [GitHub repository](https://github.com/squipix/tailwind-datatables).


[badge_license]:   https://img.shields.io/github/license/squipix/tailwind-datatables.svg?style=flat-square
[badge_laravel]:   https://img.shields.io/badge/Laravel-10.x,%2011.x,%2012.x-orange.svg?style=flat-square
[badge_build]:     https://img.shields.io/github/actions/workflow/status/squipix/tailwind-datatables/run-tests.yml?style=flat-square
[badge_coverage]:  https://img.shields.io/github/actions/workflow/status/squipix/tailwind-datatables/run-tests.yml?style=flat-square
[badge_insight]:   https://img.shields.io/sensiolabs/i/de0353dd-df17-4656-b9c0-1eea95aa30a2.svg?style=flat-square
[badge_issues]:    https://img.shields.io/github/issues/squipix/tailwind-datatables.svg?style=flat-square
[badge_package]:   https://img.shields.io/badge/package-squipix/tailwind-datatables-blue.svg?style=flat-square
[badge_release]:   https://img.shields.io/github/v/release/squipix/tailwind-datatables.svg?style=flat-square
[badge_downloads]: https://img.shields.io/packagist/dt/squipix/tailwind-datatables.svg?style=flat-square

[link-gorlabs]: https://github.com/gorlabs
[link-author]:        https://github.com/squipix
[link-github-repo]:   https://github.com/squipix/tailwind-datatables
[link-github-status]: https://github.com/squipix/tailwind-datatables/actions
[link-github-issues]: https://github.com/squipix/tailwind-datatables/issues
[link-contributors]:  https://github.com/squipix/tailwind-datatables/graphs/contributors
[link-packagist]:     https://packagist.org/packages/squipix/tailwind-datatables
[link-scrutinizer]:   https://scrutinizer-ci.com/g/squipix/tailwind-datatables/?branch=master
[link-insight]:       https://insight.sensiolabs.com/projects/de0353dd-df17-4656-b9c0-1eea95aa30a2