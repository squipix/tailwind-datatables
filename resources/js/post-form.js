// Bu dosya postForm Alpine bileşenini tanımlar ve dışa aktarır.
// Alpine.data kaydı crud-datatable.js içinde registerGorlabsDatatablesAlpineComponents tarafından yapılır.

// Alpine.data'ya kaydettiğimiz fonksiyonu bir değişkene atıyoruz ve dışa aktarıyoruz.
export const postForm = (initialPostData = {}) => { // <-- Burada `export const` eklendi
    return {
        // ... mevcut tüm Alpine.js mantığı buraya devam edecek ...
        formData: {
            id: initialPostData.id || null,
            title: initialPostData.title || '',
            content: initialPostData.content || '',
            is_published: !!initialPostData.is_published,
            published_at: initialPostData.published_at || '',
        },
        isEdit: false,
        isLoading: false,

        init() {
            this.isEdit = !!this.formData.id;
        },

        async submitForm() {
            this.isLoading = true;

            let url = '';
            let method = '';

            const payload = {
                ...this.formData,
                is_published: this.formData.is_published ? 1 : 0,
                published_at: this.formData.published_at || null,
            };

            if (this.isEdit) {
                url = `/posts/${this.formData.id}`;
                method = 'PUT';
            } else {
                url = '/posts';
                method = 'POST';
            }

            try {
                const response = await fetch(url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '',
                    },
                    body: JSON.stringify(payload),
                });

                const data = await response.json();

                if (response.ok) {
                    Swal.fire('Başarılı!', data.message || 'İşlem başarıyla tamamlandı!', 'success');
                    this.$dispatch('close-modal');
                    window.dispatchEvent(new CustomEvent('datatable-reload'));
                } else {
                    const errorMessage = data.message || 'Bir hata oluştu.';
                    Swal.fire('Hata!', errorMessage, 'error');
                }
            } catch (error) {
                Swal.fire('Hata!', 'Bir ağ hatası oluştu veya sunucuya ulaşılamadı: ' + error.message, 'error');
            } finally {
                this.isLoading = false;
            }
        },
    };
};

// Ve sonra bu fonksiyonu Alpine.data'ya kaydedin (crud-datatable.js içindeki
// registerGorlabsDatatablesAlpineComponents zaten bunu yapar; buradaki kayıt kaldırıldı).
