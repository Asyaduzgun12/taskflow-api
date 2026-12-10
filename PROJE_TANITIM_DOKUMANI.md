# PROJE TANITIM DOKÜMANI
## TASKFLOW — Görev ve Proje Yönetim Sistemi REST API

**Hazırlayan:** Asya Düzgün  
**Program:** TNC Group – Software Persona Yazılım Mesleki Geliştirme Programı (Backend Geliştirme)  
**Tarih:** Aralık 2026  

---

### 1. Projenin Amacı
**TASKFLOW**, modern yazılım geliştirme ekiplerinin iş süreçlerini düzenli, izlenebilir ve ölçeklenebilir bir biçimde yönetebilmeleri amacıyla geliştirilmiş bir **RESTful API** servisidir. Projenin temel amacı; gerçek hayat senaryosuna uygun bir backend mimarisi kurgulayarak Node.js çalışma ortamı, Express.js yönlendirme (routing) yapıları, ara katman (middleware) kullanımı, temel CRUD operasyonları ve JSON tabanlı kalıcı veri yönetimi yetkinliklerini uygulamalı olarak ortaya koymaktır.

---

### 2. Proje Senaryosu ve İhtiyaç Analizi
Bir yazılım şirketinde aynı anda birden fazla proje ve görev yürütülmektedir. Ekip liderleri ve geliştiriciler; hangi görevin kime atandığını, görevlerin aciliyet derecesini (önceliğini) ve mevcut ilerleme durumunu merkezi bir sistem üzerinden takip etmek istemektedir.

Bu ihtiyacı karşılamak üzere geliştirilen sistem aşağıdaki temel iş kurallarını yerine getirir:
* Ekip üyeleri için başlık, açıklama, öncelik seviyesi, durum bilgisi ve sorumlu kişi (assignee) içeren yeni görev kayıtları oluşturulabilmesi,
* Mevcut tüm görevlerin veya belirli bir kimlik numarasına (`id`) sahip tekil görevin hızlıca sorgulanabilmesi,
* Görev ilerledikçe durum (`pending`, `in-progress`, `completed`) veya öncelik (`low`, `medium`, `high`) bilgilerinin güncellenebilmesi,
* İptal edilen veya geçerliliğini yitiren görevlerin sistemden kaldırılabilmesi,
* Sistem güvenliği ve denetlenebilirlik açısından sunucuya gelen her HTTP isteğinin kayıt altına alınması.

---

### 3. Sistem Mimarisi ve Veri Modeli

#### 3.1. Katmanlı Mimari Yapısı
Kod okunabilirliğini ve bakım kolaylığını artırmak amacıyla sorumluluklar modüllere ayrılmıştır:
* **Sunucu Katmanı (`server.js`):** Uygulamanın giriş noktasıdır. JSON gövde ayrıştırıcısını (`express.json()`), loglama ara katmanını ve görev rotalarını başlatır.
* **Ara Katman (`middlewares/logger.js`):** Gelen her isteğin HTTP metodunu (`GET`, `POST`, `PUT`, `DELETE`), hedef endpoint adresini ve ISO-8601 formatındaki zaman damgasını hem konsola basar hem de `logs.txt` dosyasına işler.
* **Yönlendirme ve İş Mantığı Katmanı (`routes/taskRoutes.js`):** Tüm CRUD operasyonlarını yönetir, zorunlu alan kontrollerini yapar ve uygun HTTP durum kodlarıyla (`200`, `201`, `400`, `404`, `500`) standart JSON yanıtları döndürür.
* **Veri Katmanı (`data/tasks.json`):** Görev verilerini sunucu yeniden başlatılsa dahi korunacak şekilde JSON formatında saklar.

#### 3.2. Görev (Task) Veri Modeli
Sistemdeki her bir görev nesnesi aşağıdaki yapıda tutulmaktadır:

```json
{
  "id": "1",
  "title": "Backend API Mimarisinin Kurulması",
  "description": "Node.js ve Express.js kullanılarak temel REST API yapısının oluşturulması.",
  "status": "completed",
  "priority": "high",
  "assignee": "Asya Düzgün",
  "createdAt": "2026-12-10T10:00:00.000Z"
}
