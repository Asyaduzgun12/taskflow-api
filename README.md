# TASKFLOW - Görev ve Proje Yönetim Sistemi REST API

**TASKFLOW**, yazılım şirketleri ve geliştirme ekiplerinin proje içindeki görevleri oluşturmasını, ekip üyelerine atamasını, önceliklendirmesini, filtrelemesini ve durumlarını raporlamasını sağlayan **Node.js** ve **Express.js** tabanlı bir REST API uygulamasıdır.

Bu proje, **TNC Group - Software Persona Yazılım Mesleki Geliştirme Programı (1. Hafta: Backend Geliştirme)** bitirme projesi kapsamında geliştirilmiştir.

---

## Kullanılan Teknolojiler

- **Node.js** (Çalışma ortamı)
- **Express.js** (Web sunucusu ve modüler yönlendirme framework'ü)
- **Custom Middlewares** (İstek loglama ve veri doğrulama / validation katmanları)
- **File System (`fs`) & JSON** (Kalıcı veri depolama ve log yönetimi)
- **Postman** (API uç noktalarının test edilmesi)

---

## Kurulum ve Çalıştırma Adımları

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz:

1. Depoyu bilgisayarınıza klonlayın:
   ```bash
   git clone [https://github.com/Asyaduzgun12/taskflow-api.git](https://github.com/Asyaduzgun12/taskflow-api.git)
   ```
2. Proje dizinine geçin:
   ```bash
   cd taskflow-api
   ```
3. Gerekli bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
4. Uygulamayı başlatın:
   ```bash
   npm start
   ```
   *(Geliştirme modunda çalıştırmak için `npm run dev` komutunu kullanabilirsiniz.)*

---

## Proje Klasör Yapısı

```text
taskflow-api/
├── data/
│   └── tasks.json                 # Görev verilerinin tutulduğu JSON dosyası
├── middlewares/
│   ├── logger.js                  # Tüm API isteklerini konsola ve logs.txt dosyasına kaydeden middleware
│   └── validateTask.js            # Görev oluşturma isteklerinde alan doğrulaması yapan middleware
├── routes/
│   ├── taskRoutes.js              # Görev yönetimi CRUD, filtreleme ve arama endpoint'leri
│   └── reportRoutes.js            # İstatistiksel raporlama ve sistem özeti endpoint'leri
├── screenshots/                   # Postman test ekran görüntüleri
│   ├── 1-gorev-listeleme.png
│   ├── 2-gorev-detay.png
│   ├── 3-gorev-ekleme.png
│   ├── 4-gorev-guncelleme.png
│   └── 5-gorev-silme.png
├── logs.txt                       # Logger middleware tarafından oluşturulan istek kayıtları
├── package.json                   # Proje bağımlılıkları ve betikleri
├── PROJE_TANITIM_DOKUMANI.md      # Proje amaç, senaryo ve sistem özeti dokümanı
├── README.md                      # Kurulum ve kullanım kılavuzu
└── server.js                      # Ana sunucu giriş dosyası
```
