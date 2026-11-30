# Kimlik doğrulama ve yetkilendirme

[English](AUTHENTICATION.md) · [Türkçe](AUTHENTICATION.tr.md)

Statik bearer kimlik doğrulaması (`MCP_AUTH_TOKEN`) varsayılan ve birincil yöntem olarak
desteklenmeye devam eder; zorunlu geçiş yoktur. İsteğe bağlı haricî OAuth 2.1 Kaynak Sunucusu
desteği (çift mod) **Hermes Agent** ve **OpenWebUI** ile doğrulanmıştır; **ChatGPT** özel MCP
OAuth bağlantısı şu anda **doğrulanmamıştır** ve sürüm sertifikasyonu kapsamı dışındadır.

## Statik bearer

En az 32 karakterden oluşan, boşluk veya dağıtılan placeholder içermeyen, güçlü ve benzersiz bir
`MCP_AUTH_TOKEN` belirleyin. İstemciler her MCP isteğinde `Authorization: Bearer <yapılandırılmış token>`
gönderir. Tokenı istemcinin gizli bilgi deposunda saklayın; prompt, URL veya kaynak kontrolüne
koymayın. Token sahibi bu deployment'ın okuma erişimine ve `ALLOW_*` değişkenlerinin açtığı tüm
işlemlere erişir; bu, bireysel kullanıcı kimliği değil sunucu düzeyinde bir kimlik bilgisidir.
Sızarsa değiştirin. TLS veya uygun şekilde korunan özel ağ yine gereklidir; bearer token şifreleme değildir.

Mevcut v0.4.1 tarzı deployment'lar hiçbir OAuth ayarı olmadan açılmaya devam eder. Yükseltirken
aynı statik tokenı ve varsayılan olarak kapalı izinleri koruyun. Boş OAuth ortam değişkenleri
eklemeyin: OAuth kapalıyken tüm `OAUTH_*` ayarlarını atlayın. Statik bearer kaldırılmamıştır ve
kullanımdan kaldırılması önerilen bir yöntem olarak işaretlenmemiştir.

## OAuth işletim modeli

Bu proje OAuth **kaynak sunucusudur**; yetkilendirme sunucusu veya kimlik sağlayıcısı değildir.
Bakımı süren haricî bir OAuth/OIDC sağlayıcısı kullanın; yönetilen veya kendi barındırdığınız
bir sağlayıcı olabilir. Sıradan OIDC oturum açma desteği tek başına yeterli değildir. Sağlayıcı
ve her OAuth istemcisi; kullanıcı girişi, izin onayı, Authorization Code + PKCE S256, tam yönlendirme
izin listeleri, kayıt ve yenilemeden sorumludur. MCP sunucusu login/token/authorize araçları sunmaz,
token üretmez veya ikinci bir kullanıcı deposu tutmaz.

Sağlayıcınız şunları sağlamalıdır:

- tam olarak güvenilen issuer ile RFC 8414 yetkilendirme sunucusu metadata'sı veya OIDC discovery;
- `code` yanıtları, `authorization_code` grant'leri, `S256` PKCE ve yapılandırılmış scope'ların ilanı;
- Yerel RFC 8707 resource bağlama desteği veya güvenli biçimde yapılandırılmış sabit, tek kaynağa
  ait audience ve yetkilendirme politikasıyla access tokenların tam MCP audience değerine sınırlandırılması;
- ID token veya opaque token değil; RS256/ES256 imzaları ve `iss`, `sub`, `aud`, `exp`, `iat`,
  `jti`, `client_id` alanlarıyla **imzalı JWT access tokenlar**. Varsayılan RFC 9068 profili
  `typ: at+jwt` gerektirir; sıradan `typ: JWT` için aşağıdaki ek profil açıkça seçilmelidir;
- yayımlanan JWKS ve boşlukla ayrılmış OAuth `scope` claim'leri;
- seçtiğiniz istemcilerin gerektirdiği önceden kayıtlı istemci, CIMD ve/veya DCR desteği;
- gerektiği şekilde rotasyon veya göndericiye bağlama ile refresh token koruması, grant iptali
  ve kısa ömürlü access tokenlar.

Örneğin Auth0, [RFC 9068 access-token profilini](https://auth0.com/docs/secure/tokens/access-tokens/access-token-profiles)
ve [MCP sağlayıcı kurulumunu](https://auth0.com/ai/docs/mcp/get-started/overview) belgeler. Bu access-token
profilini seçip kaynak ve scope'ları yapılandırın; sıradan varsayılan JWT varsayılan profilin
sözleşmesini karşılamaz, ID tokenlar ise hiçbir zaman kabul edilmez. Sağlayıcıya özgü gerçek birlikte çalışabilirlik ayrı bir
kontroldür; yalnızca sağlayıcının adını vermek garanti sağlamaz. Kendi barındırdığınız sağlayıcı
aynı sözleşmeyi karşılamalıdır; paketlenmiş AS veya barındırılan hizmet kullanma zorunluluğu yoktur.

## Sunucu yapılandırması

`MCP_AUTH_TOKEN` tanımlı kalsın. Çift modu açmak için OAuth değerlerinin **dördünü de** ekleyin:

```dotenv
OAUTH_ISSUER=https://idp.example/tenant
OAUTH_RESOURCE=https://mcp.example/mcp
OAUTH_METADATA_URL=https://idp.example/tenant/.well-known/openid-configuration
OAUTH_JWKS_URI=https://idp.example/tenant/jwks
```

Bunlar örnek URL'lerdir; çalışan sağlayıcı yapılandırması değildir. `OAUTH_METADATA_URL`, bunun
yerine sağlayıcının RFC 8414 discovery belgesini gösterebilir. Güvendiğiniz sağlayıcı
ayarlarındaki issuer ve JWKS URI değerlerini aynen kopyalayın; değerler sessizce düzeltilmez.
Metadata aynı issuer/JWKS'yi ve HTTPS authorization/token endpoint'lerini belirtmelidir.
Metadata, JWKS ve authorization/token endpoint'leri issuer ile aynı origin'de olmalıdır;
başka origin'deki CDN endpoint'leri desteklenmez. URL'ler kimlik bilgisi, boşluk, query veya
fragment içeremez. Resource, proxy yol öneki veya sondaki slash olmadan dışarıdan erişilebilen
tam HTTPS `/mcp` URL'si olmalıdır. AS audience değerini protokol, port ve yol dahil aynen eşleştirin.

Başlangıçta eksik/geçersiz yapılandırma, erişilemeyen veya tutarsız metadata, statik listener
dahil sunucunun açılmasını engeller. Metadata yalnızca yöneticinin sabitlediği URL'den alınır;
isteğin Host/forwarded başlıkları veya JWT `jku`/`x5u` alanları güvenilen URL'leri seçemez.
Açıkça yapılandırılmış özel homelab sağlayıcılarına izin verilir; bu ağ güvenini işletici yönetir.
Yönlendirmeler reddedilir. Metadata/JWKS yanıtları 64 KiB ve beş saniyelik ağ I/O sınırına tabidir.
Sunucu OAuth kimlik bilgilerini ZimaOS'a iletmez.

Herkese açık HTTPS'i reverse proxy'de sonlandırın. Yalnızca `/mcp` ve iki açık metadata yolunu
bu hizmete iletin; Authorization ve WWW-Authenticate başlıklarını koruyun; iç HTTP listener'a
doğrudan erişimi sınırlayın ve ilgisiz hizmetleri açmayın. Kaynak ve sağlayıcı için güvenilen
sertifikalar kullanın; TLS doğrulamasını asla kapatmayın. Statik deployment'ınız daha önce özel
LAN HTTP endpoint'i kullanmış olsa bile OAuth HTTPS gerektirir.

Temel Compose şablonunuzla birlikte OAuth'u etkinleştirmek için OAuth desteğini içeren bir
imajla (`v0.5.0`+ veya güncel `edge`/yerel derleme) [isteğe bağlı override](../deploy/zimaos/docker-compose.oauth.yml)
dosyasındaki dört değişkeni ekleyin. Override, sağlayıcınızı veya TLS'i oluşturmaz/yapılandırmaz.

## İsteğe bağlı JWT ve introspection profili

RFC 9068 `at+jwt` yerine `typ: JWT` ile imzalı access token üreten sağlayıcılarda **JWT ve
kimlik doğrulamalı RFC 7662 introspection** profilini açıkça seçin. Bu, gevşek bir JWT fallback'i
değildir: yerel imza, issuer, tam kaynak audience değeri, zorunlu claim, zaman ve scope denetimleri
korunur; kimliği doğrulanan **her** OAuth isteğinde sağlayıcıya canlı doğrulama yapılır. Statik
bearer ve varsayılan RFC 9068 profili değişmez.

Yukarıdaki dört güven ayarına şunları ekleyin:

```dotenv
OAUTH_TOKEN_PROFILE=jwt-introspection
OAUTH_INTROSPECTION_URL=https://idp.example/tenant/introspect
OAUTH_INTROSPECTION_CLIENT_ID=resource-server-client
OAUTH_INTROSPECTION_CLIENT_SECRET=REPLACE_ME_private_introspection_credential
```

Sağlayıcınızın gerçek değerlerini kullanıp yer tutucu sırrı değiştirin. Yalnızca ilgili access
tokenları inceleyebilen ayrı bir gizli kaynak-sunucusu istemcisi yapılandırın. Bu kimlik,
kullanıcının ChatGPT/Hermes istemci kaydından ayrıdır; ZimaOS'a veya MCP istemcilerine gönderilmez.
Sunucu tarafındaki gizli bilgi deposunda koruyun. Introspection, form kodlamalı kimlik bilgileriyle
HTTP Basic ve POST gövdesi kullanır; URL'ye token konmaz. Sabitlenmiş HTTPS URL'si issuer ile aynı
origin'de olmalı ve discovery belgesindeki `introspection_endpoint` ile eşleşmelidir.

Introspection yanıtında gerçek boolean `active: true`, doğrulanmış JWT ile aynı `client_id`, `exp`
ve scope kümesi bulunmalıdır. Ek issuer/subject/audience/zaman/token türü bilgisi varsa tutarlı
olmalıdır; token türü belirtiliyorsa yalnızca Bearer kabul edilir. Access token olmayan JWT'ler
bu birleşik doğrulama sözleşmesini karşılamamalıdır. Introspection'daki `access_token` ipucu token
türünü kanıtlamaz: token claim/biçimlerini birbirinden ayırın ve gerçek ID ve refresh tokenlarının
reddedildiğini doğrulayın. Aynı access-token sözleşmesini karşılayan JWT refresh tokenlar üreten
sağlayıcı bu profille desteklenmez.
Opaque tokenlar desteklenmez. Eksik yanıt, etkin olmayan token, tutarsız bilgi, zaman aşımı,
yönlendirme veya bozuk yanıt kimlik doğrulamayı reddettirir; önbellekten kabul veya çevrimdışı
fallback yoktur. Yanıtlar discovery/JWKS ile aynı beş saniye ve 64 KiB sınırına tabidir.

Bu profil sağlayıcı gecikmesine ve erişilebilirliğine bağımlılık ekler. Access-token iptali,
introspection'a yansıdığında uygulanır. Refresh kimlik bilgilerini gizli, token ömürlerini kısa
tutun. Varsayılan profilde üç introspection ayarını da atlayın; `OAUTH_TOKEN_PROFILE` değişkenini
atlayın veya `rfc9068` yapın. Tek başına kalmış/eksik ayarlar başlangıcı engeller. Compose için
dört ayarı hizmetin environment bölümüne açıkça ekleyin; varsayılan OAuth override'ı yalnızca
dört temel güven değerini geçirir, boş introspection ayarı eklemez.

## İzin kesişimi

Keşif ve doğrulama araçları dahil her OAuth isteği `mcp:read` gerektirir. Değişiklik scope'ları
bağımsız tam değerlerdir; wildcard veya örtük yönetici scope'u yoktur.

| OAuth scope          | Deployment izni             | İşlemler                                             |
| -------------------- | --------------------------- | ---------------------------------------------------- |
| `mcp:read`           | Yalnızca kimlik doğrulama   | Tüm okumalar, keşif ve değişiklik yapmayan doğrulama |
| `mcp:app:control`    | `ALLOW_APP_CONTROL=true`    | start_app, stop_app, restart_app                     |
| `mcp:app:edit`       | `ALLOW_APP_EDIT=true`       | edit_app_compose                                     |
| `mcp:app:install`    | `ALLOW_APP_INSTALL=true`    | install_app_from_compose, install_app_from_store     |
| `mcp:app:uninstall`  | `ALLOW_APP_UNINSTALL=true`  | uninstall_app                                        |
| `mcp:system:control` | `ALLOW_SYSTEM_CONTROL=true` | restart_device                                       |

OAuth etkin izni **verilmiş scope VE açık deployment izni VE mevcut güvenlik kontrolleri**
kesişimidir. Scope kapalı yeteneği açamaz. Açık bir değişken, scope'u olmayan OAuth tokenını
yetkilendirmez. Statik bearer istekleri **OAuth scope gereksinimi olmadan** mevcut deployment
izinlerini ve güvenlik kontrollerini kullanır. 21 aracın tümü keşfedilebilir; görünür olmak,
değişiklik yapma izni değildir. Riskli Compose onayı ayrıca gereklidir.

Sunucu doğrulanmış issuer/subject/client kimliğini yalnızca onay devam isteklerini bağlamak
için kullanır; araçlar kullanıcı profili döndürmez. Aynı kimliğin yenilenmiş tokenı, gerekli
scope'ları hâlâ içeriyorsa onaya devam edebilir. Başka kullanıcı/istemci veya statik kimlik
bilgisi bu OAuth onayını kullanamaz. Yeniden başlatma bekleyen onay durumunu yine siler.

## Keşif ve hatalar

Çift mod RFC 9728 metadata'sını şu iki adreste yayımlar:

- `/.well-known/oauth-protected-resource/mcp` (challenge içindeki kanonik adres);
- `/.well-known/oauth-protected-resource` (kök keşif uyumluluğu).

Metadata sabit HTTPS kaynağını ve yetkilendirme sunucusunu, bearer başlık desteğini ve asgari
`mcp:read` scope'unu belirtir. Haricî AS discovery'sini yansıtmaz veya AS gibi davranmaz.
Değişiklik scope'ları ilk keşifte topluca istenmez; açıkça veya işlem bazlı ek yetkilendirme
challenge'larıyla alınır. `offline_access`, kaynak gereksinimi değil AS/istemci yenileme tercihidir.

Eksik/geçersiz kimlik bilgileri çift modda 401 ve OAuth metadata challenge'ı üretir. Diğer
kontrolleri geçerli olan ama yetersiz scope taşıyan token, 403 `insufficient_scope` alır; işlem
challenge'ları hem `mcp:read` hem değişiklik scope'unu içerir. Bozuk bearer sözdizimi mevcut
401 sözleşmesiyle reddedilir; AS'deki bozuk OAuth protokol istekleri AS'nin sorumluluğudur.
Deployment izni reddi OAuth scope yükseltmesi değil, normalize edilmiş MCP araç hatasıdır.
Giriş veya scope sorununu çözerken belirsiz bir ZimaOS değişikliğini otomatik tekrarlamayın.

Sunucu önce JWT biçimli yapılandırılmış statik token dahil tam statik token eşitliğini sabit
zamanlı karşılaştırır. Yalnızca eşleşmeyen kimlik bilgileri bağımsız OAuth doğrulamasına girer;
güvensiz fallback veya JWT biçimine bakarak kimlik doğrulama yoktur. OAuth tam issuer/audience,
izin verilen imza algoritması, güvenilen anahtar, access-token türü ve geçerli zaman/claim/scope
yapısı gerektirir. Gelecekteki `nbf`/`iat`, süresi dolmuş `exp`, yanlış imza/kaynak/issuer veya
bilinmeyen anahtar reddedilir. Saatleri eşzamanlı tutun. Token ve kimlik claim'leri loglanmaz.

JWKS en fazla beş dakika önbelleklenir; saldırganın tetiklediği trafiği sınırlamak için bilinmeyen
anahtarın yeniden alınmasında 30 saniye bekleme uygulanır. Anahtar rotasyonunda örtüşme bırakın.
Varsayılan profilde bu süre içinde sağlayıcı kesintisinde önbellekteki anahtarlar hâlâ geçerli
tokenları doğrulayabilir; eksik/süresi dolmuş önbellek veya bilinmeyen anahtar hiçbir zaman kabul
edilmez. Varsayılan çevrimdışı profil anında token bazlı iptal sağlayamaz. AS grant/refresh tokenlarını iptal edin, access
token ömrünü kısa tutun; acil sızıntı anında derhal sınırlama gerekiyorsa endpoint erişimini daraltın.
Çalınan bearer tokenın tekrar kullanılması riski sürer.

## İstemci kurulumu

### Hermes statik bearer

Statik tokenı Hermes profilinin gizli ortamında saklayın; URL bağlantısındaki
`headers.Authorization` değerini bu değişkene başvuracak şekilde, örneğin
`Bearer ${ZIMA_MCP_TOKEN}` olarak yapılandırın. Token değerini sohbete veya herkese açık YAML'a
koymayın. Mevcut statik bağlantı `auth: oauth`, OAuth istemci kaydı, sağlayıcı veya scope ayarı gerektirmez.

### Hermes OAuth

Güncel Hermes sürümünde ayrı bir URL bağlantısını `auth: oauth` ile yapılandırın; statik
Authorization başlığını eklemeyin. Hermes AS'yi keşfeder, desteklendiğinde CIMD/DCR kullanır;
PKCE, token değişimi ve yenilemeyi yönetir. Önceden kayıtlı istemci için `oauth.client_id`,
gerekliyse gizli bilgi referansı, tam callback host/port/URI ve `mcp:read` ile yalnızca gerekli
değişiklik scope'larını içeren `oauth.scope` ayarlayın. `hermes mcp login <name>` çalıştırıp
tarayıcı onayını tamamlayın. Uzak host'ta desteklenen Desktop callback relay, loopback port
forward veya güncel belgelenmiş uzak callback akışını kullanın. İstemcinin tam kayıtlı redirect
URI'sini koruyun. [Hermes MCP belgelerine](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) bakın.

### OpenWebUI OAuth

Güncel OpenWebUI yönetici arayüzünde OpenAPI köprüsü değil, yerel MCP/Streamable HTTP tool-server
bağlantısı ekleyin. Yerel OAuth 2.1 dinamik kayıt veya önceden kayıtlı OAuth istemci modunu seçin.
Kaynak URL'sini ve OAuth scope ayarından `mcp:read` ile gerekli değişiklik scope'larını yapılandırın.
Sağlayıcı, dış WebUI URL'sine dayanan tam callback'i kabul etmelidir:
`/oauth/clients/{client_id}/callback`; kurulumunuzun gösterdiği/ürettiği gerçek URI'yi kullanın.
Kullanıcılar bu sunucuya bağlanıp sağlayıcı giriş/onayını tamamlar. WebUI oturum ve OAuth token
depolarını özel tutun. Belirli bir sürümde otomatik değişiklik scope yükseltmesi veya CIMD
varsaymayın; gerekirse gereken scope'ları önceden yetkilendirin, kullanılmayan izinleri açmayın.

### ChatGPT OAuth (doğrulanmamış)

> **Durum:** Doğrulanmamış / sertifikasız. Genel OAuth 2.1 RS endpoint'leri MCP
> spesifikasyonunu izler ancak ChatGPT özel MCP OAuth bağlantısı bu proje tarafından
> sertifikalanmamıştır.

[ChatGPT Plugins](https://chatgpt.com/plugins) sayfasında artı düğmesini ve **Add custom MCP
server** seçeneğini açın; ad ve Connection alanına herkese açık erişilebilir HTTPS MCP URL'sini
girin. Bu seçeneğin kullanılabilirliğini hesap ve çalışma alanı politikaları belirler.
Sağlayıcının ve güncel bağlantı arayüzünün desteklediği CIMD/DCR veya önceden kayıtlı istemci
bilgileriyle OAuth seçin. **Yönetim sayfasında gösterilen tam redirect URI'sini**
sağlayıcının izin listesine kopyalayın. RFC 9207 issuer tanımlama doğru ilan edildiğinde güncel
OpenAI host'ları sabit callback; aksi durumda callback kimliğine özgü URI kullanır. Tahmin etmeyin.
Sağlayıcı ilan ettiğinde authorization yanıtlarında doğru issuer'ı döndürmeli, S256 desteklemeli
ve hem authorization hem token isteğinde resource parametresini bağlamalıdır.

Kullanıcı bağlantısı/onayı sonrasında araçları listeleyin ve `get_system_info` gibi zararsız bir
okuma çağırın. Gerçek değişiklik göndermeden eksik değişiklik scope'unun reddini doğrulayın.
Başarılı Inspector veya sentetik HTTP testi **ChatGPT bağlantısının çalıştığına kanıt değildir**.
[OpenAI kimlik doğrulama belgelerine](https://developers.openai.com/plugins/build/auth) bakın.

## Sorun giderme

| Belirti                                                                 | Kontrol                                                                                                                                                                                                        |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OAuth değişkenleri eklendikten sonra mevcut statik deployment açılmıyor | Yalnız statik mod için dördünü de atlayın; boş/eksik değerler başlangıcı bilerek engeller.                                                                                                                     |
| OAuth metadata doğrulaması başarısız                                    | Tam issuer/JWKS eşleşmesini, güvenilen sertifikaları, aynı origin'deki HTTPS endpoint'lerini, S256/code/okuma scope metadata'sını ve ağ erişimini kontrol edin.                                                |
| Token 401 ile reddediliyor                                              | Yapılandırılan access-token profilini kullanın; ID token kullanmayın. İmza, issuer, audience, zaman ve JWT modunda kimlik doğrulamalı introspection'ı kontrol edin. Destek bildirimlerine token yapıştırmayın. |
| Token 403 insufficient_scope alıyor                                     | mcp:read ile tam işlem scope'unu verip yeniden yetkilendirin; yalnız ALLOW_* değiştirmek tokena scope vermez.                                                                                                  |
| Scope verilmesine rağmen değişiklik kapalı                              | Eşleşen ALLOW_* deployment izni de true olmalıdır. Beklenen reddi kaldırmak için izni gelişigüzel açmayın.                                                                                                     |
| Sağlayıcı geçersiz istemci veya redirect bildiriyor                     | İstemcinin desteklediği kayıt modunu ve tam kayıtlı callback'i kullanın. ChatGPT callback'ini seçmeden önce issuer tanımlama desteğini doğrulayın.                                                             |
| Yerel istemci token yenileyemiyor                                       | Sağlayıcının yenileme politikası ve offline_access gereksinimlerini, korunan istemci kaydını ve özel token deposunu kontrol edin. Kaynak sunucusu token yenilemez.                                             |
| ChatGPT sunucuyu ekleyemiyor veya bağlanamıyor                          | Hesap/çalışma alanı politikasını, herkese açık HTTPS keşfini ve desteklenen Streamable HTTP endpoint'ini kontrol edin. Başarılı Inspector testi tek başına ChatGPT uyumluluğunu kanıtlamaz.                    |

## Yükseltme kontrol listesi

1. Statik tokenınızı, ZimaOS yapılandırmanızı ve mevcut varsayılan kapalı değişiklik politikasını koruyun.
2. İstenen kaynağı içeren tam çıktıya yükseltin; kimlik doğrulama geçişi gerekmez.
3. Önce mevcut statik istemciyi yeniden bağlayıp keşif/okuma/varsayılan kapalı izin retlerini doğrulayın.
4. OAuth ekliyorsanız uyumlu sağlayıcıyı, tam kaynağı ve istemci callback'lerini ayrıca yapılandırın.
5. Dört güven değişkenini birlikte ekleyip başlangıç, metadata ve token/scope retlerini doğrulayın.
6. Güvenmeden önce her gerçek istemciyi kendi yerel mekanizmasıyla test edin. Statik bağlantıyı,
   reddedilen OAuth kimlik bilgisinin fallback'i değil, desteklenen bağımsız yol olarak koruyun.
