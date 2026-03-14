* [الصفحة الرئيسية لـ Squipix Tailwind Datatable](../../README.md)
# دليل تثبيت Laravel + Vue + Tailwind DataTables

يوفر هذا الدليل تعليمات خطوة بخطوة لإنشاء مشروع Laravel، وإعداد Vue وInertia.js، وتثبيت وتهيئة حزمة `squipix/tailwind-datatables`.

---

## 1. إنشاء مشروع Laravel

أولاً، أنشئ مشروع Laravel جديداً. يُرجى البدء بتطوير مشروعك من هذه الخطوة؛ فهي ضرورية لضمان بداية صحيحة:

```bash
laravel new squipix-datatable-vue && cd squipix-datatable-vue && composer require laravel/breeze --dev && touch resources/js/bootstrap.js && php artisan breeze:install vue &&  rm resources/js/app.ts && rm vite.config.ts && rm -rf resources/js/pages
 

```
إصلاح فوضى ملف package.json

ملف package.json الذي يأتي مع تثبيت Laravel-Vue الجديد يكون نظيفاً ومنظماً. ومع ذلك، عند تشغيل أمر `breeze:install vue`، يُفسد هذا السقالة البنية الموجودة. يُعالج سكريبت التثبيت لدينا معظم الأضرار الناجمة عن هذه الإضافة، لكنك تحتاج الآن إلى تنظيف ملف package.json الخاص بك لأنه أصبح فوضوياً بسبب أمر `breeze:install vue` وسيتسبب في تعارضات.

في هذه المرحلة، يجب أن يبدو ملف package.json كما يلي:

```json
{
    "private": true,
    "type": "module",
    "scripts": {
        "build": "vite build",
        "build:ssr": "vite build && vite build --ssr",
        "dev": "vite",
        "format": "prettier --write resources/",
        "format:check": "prettier --check resources/",
        "lint": "eslint . --fix"
    },
    "devDependencies": {
        "@eslint/js": "^9.19.0",
        "@tailwindcss/forms": "^0.5.3",
        "@tailwindcss/postcss": "^4.1.11",
        "@types/node": "^22.13.5",
        "@vue/eslint-config-typescript": "^14.3.0",
        "autoprefixer": "^10.4.12",
        "eslint": "^9.17.0",
        "eslint-config-prettier": "^10.0.1",
        "eslint-plugin-vue": "^9.32.0",
        "postcss": "^8.4.31",
        "prettier": "^3.4.2",
        "prettier-plugin-organize-imports": "^4.1.0",
        "prettier-plugin-tailwindcss": "^0.6.11",
        "typescript-eslint": "^8.23.0",
        "vue-tsc": "^2.2.4"
    },
    "dependencies": {
        "@inertiajs/vue3": "^2.0.0",
        "@vitejs/plugin-vue": "^5.2.1",
        "@vueuse/core": "^12.8.2",
        "class-variance-authority": "^0.7.1",
        "clsx": "^2.1.1",
        "concurrently": "^9.0.1",
        "laravel-vite-plugin": "^1.0",
        "lucide-vue-next": "^0.468.0",
        "reka-ui": "^2.2.0",
        "tailwind-merge": "^3.2.0",
        "tailwindcss": "^4.1.1",
        "tw-animate-css": "^1.2.5",
        "typescript": "^5.2.2",
        "vite": "^6.2.0",
        "vue": "^3.5.13",
        "ziggy-js": "^2.4.2"
    } 
}

```

## 2. تثبيت حزمة Composer

```bash
composer require squipix/tailwind-datatables
```
نشر أصول الحزمة:

```bash

composer update

php artisan vendor:publish --tag=tailwind-datatables-views
php artisan vendor:publish --tag=squipix-tailwind-datatables-config 
php artisan vendor:publish --tag=tailwind-datatables-css
```

بعد ذلك، قم بتحديث محتوى ملف `resources/js/app.js` كما هو موضح أدناه. يجب أن يكون هذا الملف موجوداً بالفعل.
```typescript 

// resources/js/app.js
import '../css/app.css';
// ********************************************************************
// * DataTables والمكتبات ذات الصلة (الاحتياجات العامة فقط)           *
// ********************************************************************

import jQuery from 'jquery';
window.jQuery = jQuery;
window.$ = jQuery;

import 'datatables.net';
import 'datatables.net-buttons';
import 'datatables.net-buttons/js/buttons.html5.js'; 
import 'datatables.net-buttons/js/buttons.print.js'; 
import 'datatables.net-buttons/js/buttons.colVis.js'; 
import 'datatables.net-responsive';



import JSZip from 'jszip';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
window.JSZip = JSZip;
window.pdfMake = pdfMake;
window.pdfMake.vfs = pdfFonts.vfs;

import Swal from 'sweetalert2';
window.Swal = Swal;

import dayjs from 'dayjs';
window.dayjs = dayjs;
import Alpine from 'alpinejs';

import { registerGorlabsDatatablesAlpineComponents } from '../../vendor/squipix/tailwind-datatables/resources/js/crud-datatable';


// ********************************************************************
// * كود تهيئة Inertia.js و Vue الحالي (لا تغيّره)                    *
// ********************************************************************
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createApp, h } from 'vue';
import { ZiggyVue } from 'ziggy-js';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.vue`,
            import.meta.glob('./Pages/**/*.vue'),
        ),
    setup({ el, App, props, plugin }) {
        return createApp({ render: () => h(App, props) })
            .use(plugin)
            .use(ZiggyVue)
            .mount(el);
    },
    progress: {
        color: '#4B5563',
    },
});
// القسم الجديد المضاف: انتظر تحميل Alpine.js وتسجيل المكونات
// يُطلق مستمع الحدث هذا عند تحميل Alpine.js من CDN وجاهزيته.
registerGorlabsDatatablesAlpineComponents(Alpine); // تسجيل المكونات
Alpine.start();



```
تحديث محتوى postcss.config.js
```js
export default {
    plugins: {
        '@tailwindcss/postcss': {},
        autoprefixer: {},
    },
};
```



## 6. إعدادات Vite
   قم بتحديث محتوى ملف `vite.config.js` كما هو موضح أدناه. يجب أن يكون هذا الملف موجوداً بالفعل.

```typeScript
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue';
export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/js/app.js'
            ],
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
    ],
    build: {
        minify: true, // تفعيل الضغط
        sourcemap: true, // إنشاء sourcemap لتسهيل تصحيح الأخطاء
    },
    server: {
        cors: true,
    },

});




```
## 7. تحديث محتوى `resources/js/types/global.d.ts`

```ts
//resources/js/types/globals.d.ts
import { AppPageProps } from '@/types/index';
import type Swal from 'sweetalert2'; // استخدام type import
import type dayjs from 'dayjs';     // استخدام type import
import type Alpine from 'alpinejs';  // استخدام type import
import type * as pdfMake from 'pdfmake/build/pdfmake'; // استخدام type import
import type * as JSZip from 'jszip'; // استخدام type import

// توسيع واجهة ImportMeta لـ Vite...
declare module 'vite/client' {
    interface ImportMetaEnv {
        readonly VITE_APP_NAME: string;
        [key: string]: string | boolean | undefined;
    }

    interface ImportMeta {
        readonly env: ImportMetaEnv;
        readonly glob: <T>(pattern: string) => Record<string, () => Promise<T>>;
    }
}

declare module '@inertiajs/core' {
    interface PageProps extends InertiaPageProps, AppPageProps {}
}

declare module 'vue' {
    interface ComponentCustomProperties {
        $inertia: typeof Router;
        $page: Page;
        $headManager: ReturnType<typeof createHeadManager>;
    }
}

declare global {
    interface Window {
        GorlabsDatatables: {
            date: (format: string) => (data: any, type: string, row: any) => string;
            statusBadge: (publishedText: string, draftText: string) => (data: any, type: string, row: any) => string;
            actions: (updateUrlPrefix: string, deleteUrlPrefix: string) => (data: any, type: string, row: any) => string;
            // أضف هنا بقية توابع GorlabsDatatables
        };
        Swal: any; // يمكنك إضافة تعريف مماثل لـ SweetAlert2
        openFormModal: (title: string, url: string, item: any | null) => void; // للدالة العامة أيضاً
    }
}

// ********************************************************************
// * القسم الجديد المضاف: تعريفات كائن Window العامة                   *
// ********************************************************************
declare global {
    interface Window {
        Swal: typeof Swal;
        dayjs: typeof dayjs;
        Alpine: typeof Alpine;
        pdfMake: typeof pdfMake;
        JSZip: typeof JSZip;
        jQuery: JQuery;
        $: JQuery;
        crudDataTable: (config: any) => any;
    }
}

```



## 8. ملفات PHP الخلفية
   ### إنشاء ملف Migration
   أنشئ ملف migration لإعداد جدول posts واستبدل محتواه بالتالي:
```bash
php artisan make:migration create_posts_table
```

سيكون مسار الملف المُنشأ: `database/migrations/YYYY_MM_DD_HHMMSS_create_posts_table.php` (حيث YYYY_MM_DD_HHMMSS تتغير بحسب التاريخ والوقت). قم بتحديث محتواه كما يلي:
```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * تشغيل عمليات الترحيل.
     */
    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('content');
            $table->timestamp('published_at')->nullable(); // تاريخ النشر
            $table->boolean('is_published')->default(false); // الحالة (هل تم النشر؟)
            $table->string('status')->default('draft'); // أضيف كمثال
            $table->timestamps();
        });
    }

    /**
     * عكس عمليات الترحيل.
     */
    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};
```

### إنشاء النموذج (Model)
أنشئ نموذج Post وملف PostFactory.php واستبدل محتواهما بالتالي:

```bash
php artisan make:model Post -f
```
سيكون مسار الملف المُنشأ: `app/Models/Post.php`. قم بتحديث محتواه كما يلي:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'content',
        'published_at',
        'is_published',
        'status',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'published_at' => 'datetime',
    ];
}


```
### يجب أن يكون محتوى PostFactory.php كما يلي:

```php
<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Post>
 */
class PostFactory extends Factory
{
    /**
     * تعريف الحالة الافتراضية للنموذج.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(rand(3, 8)),
            'content' => fake()->paragraphs(rand(1, 3), true),
            'published_at' => fake()->optional(0.8)->dateTimeThisYear(), // يعطي تاريخاً باحتمال 80%
            'is_published' => fake()->boolean(90), // true باحتمال 90%
            'status' => fake()->randomElement(['draft', 'published', 'archived']),
        ];
    }
}
```

```bash
php artisan make:seeder PostSeeder
```

### محتوى PostSeeder.php:

```php
<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    /**
     * تشغيل بذور قاعدة البيانات.
     */
    public function run(): void
    {
        // إنشاء 50 منشوراً وهمياً
        Post::factory()->count(50)->create();
    }
}

```

### محتوى DatabaseSeeder.php

```php
<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Database\Factories\PostFactory;use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * بذر قاعدة بيانات التطبيق.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
        $this->call([PostSeeder::class,]);
    }
}

```

### إنشاء فئة DataTable

أنشئ فئة `PostsDataTable` واستبدل محتواها بالتالي:

```bash
php artisan datatable:make PostsDataTable --model=Post
```

سيكون مسار الملف المُنشأ: `app/DataTables/PostsDataTable.php`. قم بتحديث محتواه كما يلي:

```php
<?php

namespace App\DataTables;

use App\Models\Post;
use Illuminate\Database\Eloquent\Builder as QueryBuilder;
use Yajra\DataTables\EloquentDataTable;
use Yajra\DataTables\Html\Builder as HtmlBuilder;
use Yajra\DataTables\Html\Button;
use Yajra\DataTables\Html\Column;
use Yajra\DataTables\Services\DataTable;

class PostsDataTable extends DataTable
{
    public function query(Post $model): QueryBuilder
    {
        return $model->newQuery()->select('id', 'title', 'content', 'is_published', 'published_at', 'status', 'created_at', 'updated_at');
    }

    public function dataTable(QueryBuilder $query): EloquentDataTable
    {
        return (new EloquentDataTable($query))
            ->setRowId('id')
            ->addColumn('select_checkbox', function(Post $post) {
                return '';
            })
            ->addColumn('actions', function(Post $post) {
                return '';
            })
            ->editColumn('is_published', function(Post $post) {
                return $post->is_published ? 1 : 0;
            })
            ->editColumn('published_at', function(Post $post) {
                return $post->published_at ? $post->published_at->format('Y-m-d H:i:s') : null;
            })
            ->editColumn('title', function(Post $post) {
                $title = $post->title;
                if (strlen($title) > 24) {
                    return substr($title, 0, 24) . ' ...';
                }
                return $title;
            })
            ->editColumn('content', function(Post $post) {
                $content = $post->content;
                if (strlen($content) > 34) {
                    return substr($content, 0, 34) . ' ...';
                }
                return $content;
            });
    }

    public function html(): HtmlBuilder
    {
        return $this->builder()
            ->setTableId('posts-table')
            ->columns($this->getColumns())
            ->minifiedAjax()
            ->orderBy(1)
            ->select(false)
            ->buttons([
                Button::make('create'),
                Button::make('export'),
                Button::make('print'),
                Button::make('reset'),
                Button::make('reload')
            ]);
    }

    public function getColumns(): array
    {
        $columns = [
            Column::computed('select_checkbox')
                ->title('<input type="checkbox" id="select-all-checkbox" class="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500">')
                ->exportable(false)
                ->printable(false)
                ->width(10)
                ->addClass('text-center')
                ->orderable(false)
                ->searchable(false)
                ->footer('')
                ->responsivePriority(1),
            Column::make('id')->responsivePriority(2),
            Column::make('title')->responsivePriority(3),
            Column::make('content')->responsivePriority(5),
            Column::make('published_at')
                ->title('Published At')
                ->width(150)
                ->responsivePriority(4),
            Column::make('is_published')
                ->title('Published')
                ->width(100)
                ->responsivePriority(4),
            Column::make('status')->responsivePriority(4),
        ];

        $columns[] = Column::computed('actions')
            ->title('ACTIONS')
            ->exportable(false)
            ->printable(false)
            ->width(120)
            ->addClass('text-center')
            ->orderable(false)
            ->searchable(false)
            ->footer('')
            ->responsivePriority(1);

        return $columns;
    }

    protected function filename(): string
    {
        return 'Posts_' . date('YmdHis');
    }
}


```

### إنشاء المتحكم (Controller)

أنشئ فئة `PostController` واستبدل محتواها بالتالي:

```bash
php artisan make:controller PostController
```
سيكون مسار الملف المُنشأ: `app/Http/Controllers/PostController.php`. قم بتحديث محتواه كما يلي:
```php
<?php

namespace App\Http\Controllers;

use App\DataTables\PostsDataTable;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class PostController extends Controller
{
    public function index(PostsDataTable $postsDataTable)
    {
        $columns = $postsDataTable->getColumns();

        $formattedColumns = collect($columns)->map(function ($column) {
            return [
                'data' => $column->data,
                'name' => $column->name,
                'title' => $column->title,
                'orderable' => $column->orderable,
                'searchable' => $column->searchable,
                'className' => $column->className ?? '',
            ];
        })->toArray();

        return Inertia::render('Posts/Index', [
            'columns' => $formattedColumns,
        ]);
    }

    public function ajaxData(PostsDataTable $dataTable)
    {
        Log::info('معاملات طلب DataTables AJAX:', request()->all());
        return $dataTable->dataTable($dataTable->query(new Post()))->make(true);
    }

    public function create()
    {
        return view('tailwind-datatables::datatables.form', ['post' => new Post()]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'is_published' => 'nullable|boolean',
            'published_at' => 'nullable|date',
        ]);

        $data = $request->except(['published_at']);
        $data['published_at'] = $request->input('published_at') ? now()->parse($request->input('published_at')) : null;
        $data['is_published'] = (bool) $request->input('is_published', 0);

        $post = Post::create($data);

        return response()->json(['success' => 'تم إنشاء المنشور بنجاح.', 'post' => $post]);
    }

    public function edit(Post $post)
    {
        $post->published_at_formatted = $post->published_at ? $post->published_at->format('Y-m-d\TH:i') : '';

        return view('tailwind-datatables::datatables.form', compact('post'));
    }

    public function update(Request $request, Post $post)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'is_published' => 'boolean|nullable',
            'published_at' => 'nullable|date',
        ]);

        $data = $request->except(['published_at']);
        $data['is_published'] = (bool) $request->input('is_published', 0);
        $data['published_at'] = $request->input('published_at') ? now()->parse($request->input('published_at')) : null;

        $post->update($data);

        return response()->json(['success' => 'تم تحديث المنشور بنجاح.', 'post' => $post]);
    }

    public function destroy(Post $post)
    {
        try {
            $post->delete();
            return response()->json(['success' => 'تم حذف المنشور بنجاح.']);
        } catch (\Exception $e) {
            Log::error('حدث خطأ أثناء حذف المنشور: ' . $e->getMessage(), ['post_id' => $post->id]);
            return response()->json(['error' => 'حدث خطأ أثناء حذف المنشور.'], 500);
        }
    }
}



```

### مكوّن Vue

أنشئ ملف `resources/js/Pages/Posts/Index.vue` واستبدل محتواه بالتالي:

```bash
mkdir -p resources/js/Pages/Posts
touch resources/js/Pages/Posts/Index.vue
```

سيكون مسار الملف المُنشأ: `resources/js/Pages/Posts/Index.vue`. قم بتحديث محتواه كما يلي:

```vue
<script setup lang="ts">
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';

    import { Head } from '@inertiajs/vue3';

    import { onMounted, ref } from 'vue';

    // تعريف خاصية columns القادمة من الخلفية

    const props = defineProps<{
        columns: Array<{
            data: string;

            name: string;

            title: string;

            orderable: boolean;

            searchable: boolean;

            className?: string; // خيار className اختياري
        }>;
    }>();

    console.log('Props Columns:', props.columns);

    // إنشاء ref لبنية HTML الخاصة بـ DataTables

    const dataTableContainer = ref<HTMLElement | null>(null);

    // تعريف إعداد crudDataTable باستخدام الأعمدة من props

    const datatableConfig = {
        datatableId: 'posts-table',

        ajaxUrl: route('posts.data'),

        columns: props.columns, // الحصول على الأعمدة من props!

        perPage: 10,

        perPageSelect: [10, 25, 50, 100, -1],

        addNewButtonText: 'إضافة منشور جديد',

        addEditUrl: route('posts.create'),

        updateUrlPrefix: route('posts.update', ''),

        deleteUrlPrefix: route('posts.destroy', ''),

        initialFormState: {},

        responsive: true, // تفعيل ميزة الاستجابة
    };

    // ref لتخزين نسخة DataTables

    const dataTableInstance = ref<any>(null);

    const $ = window.$ as any;

    onMounted(() => {
        // التأكد من توفر jQuery وDataTables عالمياً

        if (typeof window.$ === 'undefined' || typeof (window.$ as any).fn.DataTable === 'undefined') {
            console.error('jQuery أو DataTables غير متوفر عالمياً.');

            return;
        }

        // التحقق من وجود GorlabsDatatables

        if (typeof window.GorlabsDatatables === 'undefined') {
            console.error('GorlabsDatatables غير متوفر عالمياً.');

            return;
        }

        // تهيئة DataTables

        // نستخدم 'as any' لمنع TypeScript من تحميل نوع jQuery بشكل زائد

        dataTableInstance.value = $('#' + datatableConfig.datatableId).DataTable({
            processing: true,

            serverSide: true,

            ajax: {
                url: datatableConfig.ajaxUrl,

                type: 'GET',

                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },

                dataSrc: function (json: any) {
                    // console.log('DataTables ajax response:', json); // يمكنك إلغاء التعليق للتصحيح

                    return json.data || json;
                },

                error: function (xhr: any, error: any, thrown: any) {
                    console.error('خطأ Ajax:', xhr.responseText, error, thrown);

                    if (typeof window.Swal !== 'undefined') {
                        window.Swal.fire('خطأ!', 'حدثت مشكلة أثناء تحميل البيانات.', 'error');
                    } else {
                        alert('خطأ! حدثت مشكلة أثناء تحميل البيانات.');
                    }
                },
            },

            columns: datatableConfig.columns.map((col) => {
                // التحويل إلى تنسيق الأعمدة المتوقع من DataTables

                const dtCol: any = {
                    data: col.data,

                    name: col.name,

                    title: col.title,

                    orderable: col.orderable,

                    searchable: col.searchable,

                    className: col.className || '',
                };

                // تطبيق دوال العرض المخصصة

                if (col.name === 'select_checkbox') {
                    dtCol.render = function (data: any, type: string, row: any) {
                        return `<input type="checkbox" class="form-checkbox" value="${row.id || ''}">`;
                    };

                    dtCol.className = 'select-checkbox';

                    dtCol.orderable = false;

                    dtCol.searchable = false;

                    dtCol.data = null; // select_checkbox ليس له مصدر بيانات
                } else if (col.name === 'published_at') {
                    dtCol.render = window.GorlabsDatatables.date('YYYY-MM-DD HH:mm');
                } else if (col.name === 'is_published') {
                    dtCol.render = window.GorlabsDatatables.statusBadge('منشور', 'مسودة');
                } else if (col.name === 'status') {  
                    dtCol.render = window.GorlabsDatatables.statusBadge('منشور', 'مسودة');
                } else if (col.name === 'actions') {
                    dtCol.data = null; // الإجراءات ليس لها مصدر بيانات

                    dtCol.defaultContent = '';

                    dtCol.orderable = false;

                    dtCol.searchable = false;

                    // تشغيل دالة العرض ضمن سياق عرض DataTables

                    dtCol.render = window.GorlabsDatatables.actions(datatableConfig.updateUrlPrefix, datatableConfig.deleteUrlPrefix);
                }

                return dtCol;
            }),

            order: [[1, 'desc']], // الترتيب الافتراضي: ID تنازلياً

            pageLength: datatableConfig.perPage,

            lengthMenu: datatableConfig.perPageSelect,

            responsive: datatableConfig.responsive, 

            dom: '<"flex flex-col sm:flex-row justify-between items-center mb-4"lfB><"overflow-x-auto"rt><"flex flex-col sm:flex-row justify-between items-center mt-4"ip>',

            buttons: [
                'copy',
                'excel',
                'csv',
                'pdf',
                'print',

                {
                    text: datatableConfig.addNewButtonText,

                    className: 'bg-blue-500 text-white px-5 py-2 rounded shadow hover:bg-blue-600 transition',

                    attr: {
                        'data-dusk': 'add-new-post-button',
                    },

                    action: () => {
                        window.openFormModal(datatableConfig.addNewButtonText, datatableConfig.addEditUrl, null);
                    },
                },
            ],

            initComplete: function (_settings: any, _json: any) {
                console.log('اكتملت تهيئة DataTables.');

                ($(this.api().table().node()) as any).css('visibility', 'visible');
            },
        });

        // الاستماع لحدث إعادة تحميل DataTables

        window.addEventListener('datatable-reload', () => {
            if (dataTableInstance.value) {
                console.log('تم استقبال حدث datatable-reload. إعادة تحميل DataTable.');

                dataTableInstance.value.ajax.reload(null, false);
            }
        });

        // الاستماع لأحداث النافذة العامة لـ Alpine.js

        document.addEventListener('edit-item', (event: CustomEvent) => {
            const item = event.detail;

            console.log('تم استقبال حدث تعديل العنصر:', item);

            const url = route('posts.edit', { post: item.id }); // المسار الصحيح مع Ziggy

            const title = `تعديل المنشور: ${item.title || item.id}`;

            window.openFormModal(title, url, item);
        });

        document.addEventListener('delete-item', (event: CustomEvent) => {
            const itemId = event.detail.id;

            console.log('تم استقبال حدث حذف العنصر ذي المعرف:', itemId);

            if (typeof window.Swal !== 'undefined') {
                window.Swal.fire({
                    title: 'هل أنت متأكد؟',

                    text: 'هل تريد حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء!',

                    icon: 'warning',

                    showCancelButton: true,

                    confirmButtonColor: '#d33',

                    cancelButtonColor: '#3085d6',

                    confirmButtonText: 'نعم، احذف!',

                    cancelButtonText: 'إلغاء',
                }).then(async (result) => {
                    if (result.isConfirmed) {
                        try {
                            const url = route('posts.destroy', { post: itemId }); // المسار الصحيح مع Ziggy

                            const response = await fetch(url, {
                                method: 'DELETE',

                                headers: {
                                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',

                                    Accept: 'application/json',

                                    'Content-Type': 'application/json',
                                },
                            });

                            if (!response.ok) {
                                const errorData = await response.json();

                                throw new Error(errorData.message || `فشلت عملية الحذف. حالة HTTP: ${response.status}`);
                            }

                            const data = await response.json();

                            window.Swal.fire('تم الحذف!', data.success, 'success');

                            if (dataTableInstance.value) {
                                dataTableInstance.value.ajax.reload(null, false);
                            }
                        } catch (error: any) {
                            console.error('خطأ أثناء الحذف:', error);

                            window.Swal.fire('خطأ!', error.message || 'حدث خطأ غير معروف أثناء عملية الحذف.', 'error');
                        }
                    }
                });
            } else {
                console.warn('SweetAlert2 (Swal) غير معرّف. دالة تأكيد الحذف مفقودة.');
            }
        });
    });
</script>

<template>
    <Head title="المنشورات" />

    <AuthenticatedLayout>
        <template #header>
            <h2 class="text-xl font-semibold leading-tight text-gray-800">المنشورات</h2>
        </template>

        <div class="py-12">
            <div class="mx-auto max-w-7xl sm:px-1 lg:px-1">
                <div class="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                    <div class="p-3 text-gray-900"> 
                        <h2 class="mb-4 text-2xl text-xl font-semibold leading-tight text-gray-800">قائمة المنشورات</h2>
                        <div ref="dataTableContainer" class="">
                            <table id="posts-table" class="min-w-full divide-y divide-gray-200 dark:divide-gray-700" style="width: 100%">
                                <thead class="bg-gray-50 dark:bg-gray-800">
                                <tr>
                                    <!-- سيتم إنشاء رؤوس الأعمدة ديناميكياً من props -->

                                    <th
                                        v-for="column in datatableConfig.columns"
                                        :key="column.name"
                                        scope="col"
                                        class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                                        v-html="column.title"
                                    ></th>
                                </tr>
                                </thead>

                                <tbody class="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
                                <!-- سيتم ملؤه بواسطة DataTables عبر ajax -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- تضمين قالب النافذة المنبثقة من الحزمة --> 

            <div
                x-data="globalModal()"
                x-show="open"
                x-transition:enter="transition ease-out duration-300"
                x-transition:enter-start="opacity-0"
                x-transition:enter-end="opacity-100"
                x-transition:leave="transition ease-in duration-200"
                x-transition:leave-start="opacity-100"
                x-transition:leave-end="opacity-0"
                class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                @keydown.escape.window="closeModal"
            >
                <div
                    class="relative max-h-full w-full max-w-4xl overflow-auto rounded-lg bg-white p-6 shadow-lg dark:bg-gray-900"
                    @click.away="closeModal"
                >
                    <h2 class="mb-4 text-xl font-semibold" x-text="title"></h2>

                    <div id="modal-content"></div>

                    <button
                        class="absolute right-4 top-4 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        @click="closeModal"
                        aria-label="إغلاق النافذة"
                    >
                        &times;
                    </button>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>

<style scoped></style>



```
### تثبيت Vue وInertia.js وTailwind CSS
أولاً، تحتاج إلى تضمين Inertia.js وVue في مشروعك، عادةً باستخدام Laravel Breeze أو طريقة مماثلة. إن لم تكن قد فعلت ذلك بعد:

## تحديث ملف tsconfig.json
لضمان أن TypeScript في مشروع Laravel الجديد يتعرف بشكل صحيح على DataTables وjQuery والمكتبات الأخرى المتاحة عالمياً، ستحتاج إلى إجراء التغييرات التالية في ملف `tsconfig.json`. تساعد هذه التعديلات TypeScript على إيجاد تعريفات الأنواع الصحيحة وتجنب أخطاء المترجم.

أضف الإدخالات التالية ضمن كائن `compilerOptions` في ملف `tsconfig.json`، أو استبدل القيم الموجودة بهذه:
```json
{
    "compilerOptions": {
         
        "lib": [
            "ES2021",
            "ESNext",
            "DOM",
            "DOM.Iterable"
        ],
        "typeRoots": [
            "./node_modules/@types",
            "./resources/js/types" // أضف الدليل الذي يحتوي على تعريفات الأنواع العامة.
        ],
        "types": [
            "vite/client",
            "./resources/js/types",  
            "jquery",  
            "node"  
        ],

        // ... (إعدادات compilerOptions الأخرى الموجودة)
    },
    "include": [
        "resources/js/**/*.ts",
        "resources/js/**/*.d.ts", // تأكد من تضمين ملفات .d.ts
        "resources/js/**/*.tsx",
        "resources/js/**/*.vue"
    ]
}
```


### تصحيح محتوى `resources/views/app.blade.php`.
```php
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Laravel') }}</title>
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <!-- الخطوط -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- السكريبتات -->
        @routes
        @vite(['resources/js/app.js', "resources/js/Pages/{$page['component']}.vue"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html> 
```


إذا لم يكن ملف tailwind.config.js موجوداً:
```bash
touch tailwind.config.js
```
### تعديل محتوى tailwind.config.js.

```js
import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.vue',
        './resources/js/*.js',
        './resources/css/*.css',
        './vendor/squipix/tailwind-datatables/resources/views/**/*.blade.php',
        './vendor/squipix/tailwind-datatables/resources/js/**/*.js', 
        './vendor/squipix/tailwind-datatables/**/*.{html,js,ts,jsx,tsx,vue,css}',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                white: {
                    DEFAULT: 'rgb(var(--color-white) / <alpha-value>)',
                },
                primary: {
                    DEFAULT: "rgb(var(--color-primary-DEFAULT) / <alpha-value>)",
                    light: "rgb(var(--color-primary-light) / <alpha-value>)",
                    "dark-light": "rgb(var(--color-primary-dark-light) / <alpha-value>)",
                },
                secondary: {
                    DEFAULT: "rgb(var(--color-secondary-DEFAULT) / <alpha-value>)",
                    light: "rgb(var(--color-secondary-light) / <alpha-value>)",
                    "dark-light": "rgb(var(--color-secondary-dark-light) / <alpha-value>)",
                },
                success: {
                    DEFAULT: "rgb(var(--color-success-DEFAULT) / <alpha-value>)",
                    light: "rgb(var(--color-success-light) / <alpha-value>)",
                    "dark-light": "rgb(var(--color-success-dark-light) / <alpha-value>)",
                },
                danger: {
                    DEFAULT: "rgb(var(--color-danger-DEFAULT) / <alpha-value>)",
                    light: "rgb(var(--color-danger-light) / <alpha-value>)",
                    "dark-light": "rgb(var(--color-danger-dark-light) / <alpha-value>)",
                },
                warning: {
                    DEFAULT: "rgb(var(--color-warning-DEFAULT) / <alpha-value>)",
                    light: "rgb(var(--color-warning-light) / <alpha-value>)",
                    "dark-light": "rgb(var(--color-warning-dark-light) / <alpha-value>)",
                },
                info: {
                    DEFAULT: "rgb(var(--color-info-DEFAULT) / <alpha-value>)",
                    light: "rgb(var(--color-info-light) / <alpha-value>)",
                    "dark-light": "rgb(var(--color-info-dark-light) / <alpha-value>)",
                },
                dark: {
                    DEFAULT: "rgb(var(--color-dark-DEFAULT) / <alpha-value>)",
                    light: "rgb(var(--color-dark-light) / <alpha-value>)",
                    "dark-light": "rgb(var(--color-dark-dark-light) / <alpha-value>)",
                },
                black: {
                    DEFAULT: 'rgb(var(--color-black) / <alpha-value>)',    
                    50: 'rgb(var(--color-black-50) / <alpha-value>)',  
                },
                'dt-primary': {
                    DEFAULT: 'rgb(var(--color-dt-primary-DEFAULT) / <alpha-value>)',
                    dark: 'rgb(var(--color-dt-primary-dark) / <alpha-value>)',
                    light: 'rgb(var(--color-dt-primary-light) / <alpha-value>)',
                },
            },
        },
    },

    plugins: [forms],
};



```



### إعدادات Tailwind CSS في app.css
قم بتحديث محتوى ملف `resources/css/app.css` كما هو موضح أدناه. يجب أن يكون هذا الملف موجوداً بالفعل.
```css
@import 'datatables.net-responsive-dt/css/responsive.dataTables.css';
@import '../css/datatables-tailwind.css';
@import 'tailwindcss';
 

/* متغيرات CSS لـ DataTables وألوان السمة المخصصة الأخرى. */
:root {
   /* لوحة ألوان Tailwind CSS الزرقاء */
   --color-primary-DEFAULT: 59 130 246;     /* blue-500: #3b82f6 */
   --color-primary-light: 219 234 254;      /* blue-100: #dbeafe */
   --color-primary-dark-light: 191 219 254; /* blue-200: #bfdbfe */

   --color-secondary-DEFAULT: 59 130 246;   /* blue-500: #3b82f6 */
   --color-secondary-light: 219 234 254;    /* blue-100: #dbeafe */
   --color-secondary-dark-light: 191 219 254;/* blue-200: #bfdbfe */

   --color-success-DEFAULT: 59 130 246;     /* blue-500: #3b82f6 */
   --color-success-light: 219 234 254;      /* blue-100: #dbeafe */
   --color-success-dark-light: 191 219 254; /* blue-200: #bfdbfe */

   --color-danger-DEFAULT: 59 130 246;      /* blue-500: #3b82f6 */
   --color-danger-light: 219 234 254;       /* blue-100: #dbeafe */
   --color-danger-dark-light: 191 219 254;  /* blue-200: #bfdbfe */

   --color-warning-DEFAULT: 59 130 246;     /* blue-500: #3b82f6 */
   --color-warning-light: 219 234 254;      /* blue-100: #dbeafe */
   --color-warning-dark-light: 191 219 254; /* blue-200: #bfdbfe */

   --color-info-DEFAULT: 59 130 246;        /* blue-500: #3b82f6 */
   --color-info-light: 219 234 254;         /* blue-100: #dbeafe */
   --color-info-dark-light: 191 219 254;    /* blue-200: #bfdbfe */

   --color-dark-DEFAULT: 59 130 246;        /* blue-500: #3b82f6 */
   --color-dark-light: 219 234 254;         /* blue-100: #dbeafe */
   --color-dark-dark-light: 191 219 254;    /* blue-200: #bfdbfe */

   --dt-row-selected: 13, 110, 253;         /* درجة قريبة من الأزرق */
   --dt-row-selected-text: 255, 255, 255;
   --dt-row-selected-link: 0, 0, 0;
   --dt-row-stripe: 0, 0, 0;
   --dt-row-hover: 0, 0, 0;
   --dt-column-ordering: 0, 0, 0;
   --dt-html-background: 255, 255, 255;

   /* ألوان DataTables المخصصة (dt-primary) - بتنسيق RGB مفصولة بمسافات */
   --color-dt-primary-DEFAULT: 59 130 246; /* blue-500: #3b82f6 */
   --color-dt-primary-dark: 29 78 216;     /* blue-700: #1d4ed8 */
   --color-dt-primary-light: 96 165 250;   /* blue-400: #60a5fa */
}

```
### تعريفات المسارات (Routes)
افتح ملف `routes/web.php` وأضف تعريفات المسارات التالية:

```php
<?php

use App\Http\Controllers\PostController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// مساراتك الموجودة.
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    // مسارات PostController
    
    // صفحة قائمة المنشورات التي سيعرضها Inertia
    Route::resource('posts', \App\Http\Controllers\PostController::class); 
    // نقطة نهاية API التي ستجلب البيانات عبر طلبات AJAX من DataTables
    Route::get('/posts-data', [\App\Http\Controllers\PostController::class, 'ajaxData'])->name('posts.data');
});

```
### تحقق من اتصال قاعدة البيانات في ملف .env

```bash

php artisan migrate:fresh --seed
```

```bash 


composer update 
composer dump-autoload
php artisan optimize:clear 
npm cache verify
rm -rf node_modules yarn.lock package-lock.json
rm -rf public/build 
npm install @alpinejs/collapse @alpinejs/focus @alpinejs/persist @alpinejs/ui alpinejs class-variance-authority clsx concurrently dayjs jszip pdfmake sweetalert2 tailwind-merge tw-animate-css
npm install --save-dev @tailwindcss/postcss @types/alpinejs @types/jquery @types/pdfmake datatables.net datatables.net-buttons datatables.net-buttons-dt datatables.net-dt datatables.net-responsive datatables.net-responsive-dt jquery postcss
php artisan optimize:clear 
npm cache verify
npm run dev
```

يغطي هذا الدليل الإعداد ومحتويات الملفات الأساسية لمشروع Laravel + Vue + Tailwind DataTables. إذا كانت لديك أي أسئلة، فلا تتردد في التواصل معنا.
