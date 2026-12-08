S.push({t:T('How a write flows','Alur sebuah penulisan'), h:function(){return '<div class="kicker">Azure HorizonDB</div><h2>'+L(T('How a write flows through HorizonDB','Bagaimana penulisan mengalir di HorizonDB'))+'</h2>'+
'<div class="grid g2"><div><ol class="steps">'+[
T('App sends a change (e.g. INSERT) via the <b>read-write endpoint</b> to the writer','Aplikasi mengirim perubahan (mis. INSERT) lewat <b>endpoint read-write</b> ke writer'),
T('Writer sends the WAL to <b>WAL storage</b>','Writer mengirim WAL ke <b>WAL storage</b>'),
T('Once WAL is durably stored, the <b>commit is acknowledged</b>','Setelah WAL tersimpan tahan lama, <b>commit dikonfirmasi</b>'),
T('WAL storage streams WAL to shared data storage and <b>every reader</b> (typically milliseconds)','WAL storage mengalirkan WAL ke shared data storage dan <b>setiap reader</b> (umumnya milidetik)'),
T('WAL archived and updated pages written to <b>Azure Blob</b>','WAL diarsipkan dan halaman terbaru ditulis ke <b>Azure Blob</b>'),
T('Cache miss → node reads page from shared data storage','Cache miss → node membaca halaman dari shared data storage')
].map(function(x){return '<li>'+L(x)+'</li>';}).join('')+'</ol></div><div>'+
card(T('Offloaded from compute','Dialihkan dari compute'), ul([
T('Saving changed data and checkpointing','Menyimpan data yang berubah dan checkpointing'),
T('Archiving WAL and shipping WAL to readers','Mengarsipkan WAL dan mengirim WAL ke reader'),
T('Taking backups (Blob snapshots: fast at any size, no node resources)','Mengambil backup (snapshot Blob: cepat di ukuran berapa pun, tanpa memakai resource node)')
],'small'))+
'<div class="card" style="margin-top:14px"><h3>'+L(T('Consistency note','Catatan konsistensi'))+'</h3><p>'+L(T('Readers apply changes shortly after commit, so the read-only endpoint may not show the very latest data. Use the read-write endpoint for read-your-writes.','Reader menerapkan perubahan sesaat setelah commit, sehingga endpoint read-only mungkin belum menampilkan data terbaru. Gunakan endpoint read-write untuk read-your-writes.'))+'</p></div>'+
'</div></div>'+src([['What is Azure HorizonDB?',U.hzov]]);}});
/* HA & BC */
S.push({t:T('HorizonDB availability & recovery','Ketersediaan & pemulihan HorizonDB'), h:function(){return '<div class="kicker">Azure HorizonDB</div><h2>'+L(T('High availability and business continuity','Ketersediaan tinggi dan kelangsungan bisnis'))+'</h2>'+
'<div class="grid g3">'+
card(T('High availability','Ketersediaan tinggi'), ul([
T('Needs <b>at least two nodes</b> in the pool','Butuh <b>minimal dua node</b> di pool'),
T('Zone-redundant HA places nodes in ≥ 2 AZs','HA zone-redundant menempatkan node di ≥ 2 AZ'),
T('Readers in the read-write pool are <b>hot, readable failover targets</b>','Reader di read-write pool adalah <b>target failover yang aktif dan bisa dibaca</b>'),
T('Faster failover: shared durable WAL, no log rewind; endpoint follows the new writer','Failover lebih cepat: WAL bersama yang tahan lama, tanpa log rewind; endpoint mengikuti writer baru')],'xs'))+
card(T('Backup &amp; restore','Backup &amp; restore'), ul([
T('Retention <b>1–35 days</b>; point-in-time restore to a new cluster','Retensi <b>1–35 hari</b>; point-in-time restore ke cluster baru'),
T('Snapshot-based backups of zone-redundant Blob storage','Backup berbasis snapshot dari Blob storage zone-redundant'),
T('<b>Geo-redundant backup</b> for DR to the paired region (chosen at creation)','<b>Backup geo-redundant</b> untuk DR ke region pasangan (dipilih saat pembuatan)'),
T('No long-term retention yet','Belum ada long-term retention')],'xs'))+
card(T('Protection','Perlindungan'), ul([
T('Deleted clusters can\'t be restored → use <b>resource locks</b> / deletion protection','Cluster yang dihapus tidak bisa dipulihkan → gunakan <b>resource lock</b> / deletion protection'),
T('Cross-region reader nodes not available today','Node reader lintas region belum tersedia'),
T('Maintenance uses a system-managed window','Pemeliharaan memakai jendela yang dikelola sistem')],'xs'))+
'</div>'+src([['What is Azure HorizonDB?',U.hzov],['Security overview',U.hzsec]]);}});
/* Security */
S.push({t:T('HorizonDB security','Keamanan HorizonDB'), h:function(){return '<div class="kicker">Azure HorizonDB</div><h2>'+L(T('Security built on Zero Trust principles','Keamanan berbasis prinsip Zero Trust'))+'</h2>'+
'<div class="grid g2">'+
card(T('Network','Jaringan'), ul([
T('<b>Private endpoints</b> (Azure Private Link); VNet injection not supported','<b>Private endpoint</b> (Azure Private Link); VNet injection tidak didukung'),
T('Public access with firewall rules, <b>no IPs allowed by default</b>; avoid the 0.0.0.0 rule','Akses publik dengan aturan firewall, <b>tidak ada IP diizinkan secara default</b>; hindari aturan 0.0.0.0'),
T('Connect by FQDN, never by IP','Sambungkan via FQDN, jangan via IP')],'xs'))+
card(T('Identity &amp; access','Identitas &amp; akses'), ul([
T('Azure RBAC least privilege for management','Azure RBAC least privilege untuk manajemen'),
T('<b>Microsoft Entra ID</b> auth and user-assigned managed identities (passwordless)','Autentikasi <b>Microsoft Entra ID</b> dan user-assigned managed identity (tanpa kata sandi)'),
T('<b>SCRAM-SHA-256</b> passwords; app-specific roles; <b>row-level security</b>','Kata sandi <b>SCRAM-SHA-256</b>; role khusus aplikasi; <b>row-level security</b>')],'xs'))+
card(T('Data protection','Perlindungan data'), ul([
T('Always encrypted at rest: databases, logs, WAL segments, backups','Selalu terenkripsi at rest: database, log, segmen WAL, backup'),
T('Service-managed keys (default) or <b>customer-managed keys in Key Vault (preview)</b>, chosen at creation','Kunci dikelola layanan (default) atau <b>customer-managed key di Key Vault (preview)</b>, dipilih saat pembuatan'),
T('Data masking via PostgreSQL anonymizer patterns','Data masking dengan pola PostgreSQL anonymizer')],'xs'))+
card(T('In transit','Saat transit'), ul([
T('<b>TLS 1.2 and TLS 1.3</b>; set <code>ssl_min_protocol_version = TLSv1.3</code> when possible','<b>TLS 1.2 dan TLS 1.3</b>; atur <code>ssl_min_protocol_version = TLSv1.3</code> bila memungkinkan'),
T('Clients should use <code>sslmode=verify-full</code> or <code>verify-ca</code>','Klien sebaiknya memakai <code>sslmode=verify-full</code> atau <code>verify-ca</code>'),
T('Trust root CAs, not intermediates or individual certs','Percayai root CA, bukan intermediate atau sertifikat individual')],'xs'))+
'</div>'+src([['Security overview',U.hzsec],['What is Azure HorizonDB?',U.hzov]]);}});
/* AI */
