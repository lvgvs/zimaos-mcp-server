# ZimaOS MCP Server

[English README](README.md)

> **Yapay zekâ geliştirme bildirimi:** Bu proje GPT-5.6 Sol, GPT-6 Sol, GPT-6.1 Sol,
> Qwen3.8-27B, Gemini 4 Neon, Opus 5.5 ve GLM 5.3 Flash kullanılarak geliştirilmiştir.
> İnsan denetimi yönlendirme, kapsam/güvenlik kararları ve sürüm kararlarıyla sınırlı
> kalmıştır; kod tabanı bağımsız olarak bir insan tarafından satır satır incelenmemiştir.

Yapay zekâ asistanlarınızı (Hermes Agent veya OpenWebUI gibi) Model Context Protocol (MCP)
üzerinden ZimaOS sunucunuza bağlayın: uygulamaları inceleyin, sistem ve ağ durumunu kontrol
edin ve — yalnızca açıkça izin verdiğinizde — uygulamaları yönetin veya cihazı yeniden
başlatın.

```text
MCP istemcisi → ZimaOS MCP Server (kimlik doğrulama + izinler) → desteklenen ZimaOS API'leri
```

ZimaOS kimlik bilgilerinizi yalnızca bu sunucu tutar. SSH, shell çalıştırma, Docker socket,
ayrıcalıklı (privileged) container modu veya doğrudan host dosya/veritabanı erişimi
**kullanmaz**.

**Güncel sürüm: `v0.6.0`** (25 araç: 17 salt okunur, 8 değişiklik yapan). Digest'i
sabitlenmiş kurulum Compose dosyasını [GitHub Sürümleri](https://github.com/lvgvs/zimaos-mcp-server/releases)
sayfasından indirebilirsiniz.

## Neler yapabilir?

- **Uygulamaları izleme:** kurulu Compose uygulamalarını listeleme; container, port, sağlık
  durumu, son loglar ve uygulama bazlı CPU/bellek/ağ/disk kullanımını görme.
- **App Store'da arama ve kurulum:** kayıtlı ZimaOS App Store kataloglarında arama yapma,
  uygulama bilgilerini inceleme ve desteklenen katalog uygulamalarını kurma.
- **Compose uygulamalarını yönetme:** uygulamaları başlatma, durdurma, yeniden başlatma;
  Compose YAML ile kurma, mevcut Compose dosyalarını doğrulayıp düzenleme veya kaldırma
  (varsayılan olarak yapılandırma klasörünü koruma isteğiyle).
- **Sistem ve ağ tanılaması:** sistem özetini, host CPU/bellek/depolama ölçümlerini,
  işletim sistemi güncelleme bildirimlerini, bildirilen ağ arayüzlerini, arayüz bazlı
  IPv4/IPv6 ayarlarını ve ZeroTier hizmet durumunu okuma.
- **Varsayılan olarak güvenli:** tüm değişiklik/kontrol işlemleri bağımsız `ALLOW_*`
  bayrakları arkasında kapalı gelir. Riskli Compose kurulum ve düzenlemeleri modern MCP
  istemcilerinde açık kullanıcı onayı gerektirir.
- **Esnek kimlik doğrulama:** statik `MCP_AUTH_TOKEN` kutudan çıktığı gibi çalışır. Token
  bazlı scope gerektiğinde isteğe bağlı haricî OAuth 2.1 Kaynak Sunucusu (çift mod)
  etkinleştirilebilir — bkz. [Kimlik Doğrulama Rehberi](docs/AUTHENTICATION.tr.md).

## ZimaOS üzerine kurulum

Doğrudan ZimaOS'un Custom App arayüzü üzerinden kurabilirsiniz:

1. ZimaOS panelini açın ve **Install a customized application** seçeneğine tıklayın.
2. **Docker Compose / YAML import** seçeneğini seçin.
3. En son [GitHub Sürümüne](https://github.com/lvgvs/zimaos-mcp-server/releases) ekli
   Compose YAML dosyasını indirip içeriğini yapıştırın.
4. Tüm `CHANGE_ME_...` yer tutucularını ZimaOS bilgileriniz ve güçlü bir `MCP_AUTH_TOKEN`
   (en az 32 karakter) ile değiştirin.
5. `ALLOW_*` izin bayraklarını gözden geçirin (salt okunur mod için hepsi varsayılan
   `false`) ve **Install** düğmesine tıklayın.

GHCR üzerindeki imaj herkese açıktır; registry girişi gerekmez. Compose dosyası
`host.docker.internal:host-gateway` kullandığı için host networking veya Docker socket
olmadan ZimaOS API'sine ulaşır.

<details>
<summary>Docker ile yerelde çalıştırma (isteğe bağlı)</summary>

```bash
docker build -t zimaos-mcp-server:local .
docker run --rm --env-file /path/to/your.env -p 3900:3000 zimaos-mcp-server:local
```

</details>

## MCP istemcisi bağlama

MCP istemcinizi Streamable HTTP adresine yönlendirin:

```text
http://<zima-host>:3900/mcp
```

Yapılandırdığınız bearer token'ı `Authorization` başlığında gönderin:

```http
Authorization: Bearer <MCP_AUTH_TOKEN>
```

### Hermes Agent

[Hermes Agent](https://hermes-agent.nousresearch.com/docs) bağlarken modern MCP
(`2026-07-28`) müzakeresi ve riskli Compose kurulum/düzenlemelerinde etkileşimli onay
akışı için `protocol: stateless` ayarını ekleyin:

```yaml
mcp_servers:
  zimaos:
    url: "http://<zima-host>:3900/mcp"
    protocol: stateless
    headers:
      Authorization: "Bearer ${ZIMAOS_MCP_TOKEN}"
```

İsteğe bağlı OAuth 2.1 kurulumu (Hermes Agent ve OpenWebUI ile doğrulanmış; ChatGPT özel
bağlayıcıları doğrulanmamış) için [`docs/AUTHENTICATION.tr.md`](docs/AUTHENTICATION.tr.md)
belgesine bakın.

## Yapılandırma

### Zorunlu ayarlar

| Değişken          | Açıklama                                                          |
| ----------------- | ----------------------------------------------------------------- |
| `ZIMAOS_URL`      | ZimaOS host temel adresi, ör. `http://host.docker.internal`.      |
| `ZIMAOS_USERNAME` | API erişimi için kullanılacak ZimaOS hesabı.                      |
| `ZIMAOS_PASSWORD` | Bu ZimaOS hesabının parolası.                                     |
| `MCP_AUTH_TOKEN`  | MCP istemcileri için bearer token (en az 32 karakter, boşluksuz). |

### İzin bayrakları (tümü varsayılan olarak `false`)

Asistanınızın yalnızca izin verdiğiniz işlemleri yapması için ilgili bayrakları açın:

| Değişken               | Verdiği yetki                                                                 |
| ---------------------- | ----------------------------------------------------------------------------- |
| `ALLOW_APP_CONTROL`    | Kurulu uygulamaları başlatma, durdurma ve yeniden başlatma.                   |
| `ALLOW_APP_INSTALL`    | Compose YAML veya kayıtlı ZimaOS App Store'dan uygulama kurma.                |
| `ALLOW_APP_EDIT`       | Mevcut uygulamaların Compose YAML yapılandırmasını düzenleme.                 |
| `ALLOW_APP_UNINSTALL`  | Uygulamaları tam kimlikle kaldırma (`delete_config_folder=false`).            |
| `ALLOW_SYSTEM_CONTROL` | ZimaOS cihazını yeniden başlatma isteği (tüm uygulama ve bağlantıları keser). |

### İsteğe bağlı ayarlar

| Değişken    | Varsayılan | Açıklama                                                                                            |
| ----------- | ---------- | --------------------------------------------------------------------------------------------------- |
| `PORT`      | `3000`     | Container iç HTTP portu (`1`–`65535`).                                                              |
| `LOG_LEVEL` | `info`     | Log ayrıntı düzeyi: `debug`, `info`, `warn` veya `error`.                                           |
| `OAUTH_*`   | _(kapalı)_ | İsteğe bağlı haricî OAuth 2.1 Kaynak Sunucusu — bkz. [Kimlik Doğrulama](docs/AUTHENTICATION.tr.md). |

Tam şablon için [`.env.example`](.env.example) dosyasına bakın. Gerçek kimlik bilgilerini
asla commit etmeyin.

## Araç referansı (25 araç)

17 salt okunur aracın tamamı, tüm `ALLOW_*` bayrakları `false` iken çalışır.

### Salt okunur araçlar (17)

| Araç                             | Ne yapar?                                                                                  |
| -------------------------------- | ------------------------------------------------------------------------------------------ |
| `list_apps`                      | Kurulu Compose uygulamalarını görünen adları ve durumlarıyla listeler.                     |
| `get_app`                        | Tek bir kurulu uygulamanın normalize edilmiş ayrıntılarını döndürür.                       |
| `get_app_health`                 | Uygulama ve container sağlık bilgilerini bildirir.                                         |
| `list_app_containers`            | Bir uygulamanın container, servis ve yayınlanan portlarını listeler.                       |
| `get_app_logs`                   | Son uygulama loglarını okur (varsayılan 100, maksimum 500 satır).                          |
| `get_app_compose`                | Uygulamanın interpolate edilmiş Compose YAML'ını ve SHA-256 parmak izini okur.             |
| `get_app_resource_usage`         | Uygulama bazlı CPU, bellek, ağ, disk G/Ç ve PID kullanımı anlık görüntüsünü döndürür.      |
| `validate_app_compose`           | Yeni Compose YAML üzerinde yerel risk analizi ve ZimaOS dry-run doğrulaması yapar.         |
| `validate_app_compose_change`    | Mevcut uygulama düzenlemesini risk farkı ve güncellik kontrolüyle doğrular.                |
| `search_app_store`               | Kayıtlı ZimaOS App Store kataloglarında anahtar kelimeyle arama yapar.                     |
| `get_app_store_details`          | Belirli bir App Store girdisi için herkese açık metadata döndürür.                         |
| `get_system_info`                | ZimaOS host özetini (cihaz, işletim sistemi sürümü, mimari) döndürür.                      |
| `get_system_resources`           | Örneklenmiş host CPU, bellek ve sistem diski kapasite ölçümlerini döndürür.                |
| `get_os_update_status`           | Güncel/en son OS sürümlerini, güncelleme bildirimini, kurucu ve beta durumunu okur.        |
| `get_network_interfaces`         | ZimaOS'un bildirdiği ağ arayüzlerini ve donanım yuvalarını listeler.                       |
| `get_network_interface_settings` | Tek bir arayüz için bildirilen IPv4/IPv6 ayarlarını okur (desteklenmiyorsa `unavailable`). |
| `get_zerotier_status`            | Bildirilen ZeroTier hizmet durumunu (`online`, `offline`, `unknown`, `unavailable`) okur.  |

### Değişiklik yapan araçlar (8 — varsayılan olarak kapalı)

| Araç                                     | Gereken bayrak         | Ne yapar?                                                                         |
| ---------------------------------------- | ---------------------- | --------------------------------------------------------------------------------- |
| `start_app` / `stop_app` / `restart_app` | `ALLOW_APP_CONTROL`    | Kurulu bir uygulamayı başlatır, durdurur veya yeniden başlatır.                   |
| `install_app_from_compose`               | `ALLOW_APP_INSTALL`    | Compose YAML ile uygulama kurar (riskli yapılandırmalar onay ister).              |
| `install_app_from_store`                 | `ALLOW_APP_INSTALL`    | Kayıtlı bir App Store girdisinden uygulama kurar.                                 |
| `edit_app_compose`                       | `ALLOW_APP_EDIT`       | Uygulamanın Compose YAML'ını parmak izi ve risk farkı kontrolüyle günceller.      |
| `uninstall_app`                          | `ALLOW_APP_UNINSTALL`  | Uygulamayı tam kimlikle kaldırır (`delete_config_folder=false`).                  |
| `restart_device`                         | `ALLOW_SYSTEM_CONTROL` | Tek seferlik ZimaOS cihaz yeniden başlatma isteği gönderir (otomatik tekrar yok). |

## Güvenlik ve temel sınırlamalar

- **Güvenilir LAN/VPN veya HTTPS arkasında kullanın:** sunucu TLS'i kendisi sonlandırmaz.
  Bearer token taşıma şifrelemesi değildir; düz HTTP portunu doğrudan internete açmayın.
  OAuth modu HTTPS gerektirir.
- **En az ayrıcalık:** ZimaOS kimlik bilgileri MCP istemcilerine asla döndürülmez. OAuth
  modunda token scope'ları dağıtımın `ALLOW_*` izinlerini yalnızca daraltabilir, asla
  genişletemez.
- **Riskli onaylar modern MCP gerektirir:** riski artıran Compose kurulum ve düzenlemeleri
  eski (legacy) istemcilerde fail-closed reddedilir; modern `2026-07-28` istemcilerinde
  etkileşimli onay gerekir.
- **Bildirilen durum ve tamamlanma ayrımı:** asenkron ZimaOS yanıtları (`accepted`) işlemin
  tamamlandığını kanıtlamaz; ağ araçları ZimaOS yapılandırmasını bildirir (kanıtlanmış
  yönlendirme veya bant genişliği değildir); `get_app_resource_usage` durmuş veya özel
  uygulamaları atlayabilir; `update_app` henüz uygulanmamıştır.
- **Logları ve Compose çıktılarını hassas kabul edin:** `get_app_logs` ve `get_app_compose`
  kurulu uygulamalarınızın ürettiği sırları içerebilir.
- **Sağlık kontrolü:** `GET /health`, Docker sağlık kontrolleri için kimlik doğrulamasız
  hazır olma ucudur (hazırsa HTTP 200, sorunluysa 503 döner).

Ayrıntılı araç sözleşmeleri, sınırlar ve güvenlik semantiği için
[`docs/TOOL-USAGE.tr.md`](docs/TOOL-USAGE.tr.md) belgesine bakın.

## Belgeler

- [Sürümler](https://github.com/lvgvs/zimaos-mcp-server/releases) ve [v0.6.0 sürüm notları](docs/RELEASE-NOTES-v0.6.0.md)
- [Kimlik doğrulama ve isteğe bağlı OAuth 2.1 kurulumu](docs/AUTHENTICATION.tr.md)
- [Araç kullanımı ve güvenlik ayrıntıları](docs/TOOL-USAGE.tr.md)
- [Değişiklik günlüğü](CHANGELOG.md) · [Güvenlik politikası](SECURITY.md) · [Katkıda bulunma](CONTRIBUTING.md)

<details>
<summary>Geliştirme ve bakımcı kaynakları</summary>

Node.js 22 LTS (`>= 22.13.0`) gerektirir:

```bash
npm ci --no-audit --no-fund
npm run format:check && npm run lint && npm run typecheck && npx tsc -p tsconfig.test.json --noEmit && npm test && npm run build
```

Mühendislik belgeleri: [`PROJECT.md`](PROJECT.md) · [`STATUS.md`](STATUS.md) ·
[`DECISIONS.md`](DECISIONS.md) · [`docs/RESEARCH.md`](docs/RESEARCH.md) ·
[`docs/RELEASE.md`](docs/RELEASE.md)

</details>

## Lisans

Apache-2.0. Ayrıntılar için [`LICENSE`](LICENSE).
