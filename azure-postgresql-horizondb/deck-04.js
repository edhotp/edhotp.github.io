/* Versions */
S.push({t:T('PostgreSQL versions','Versi PostgreSQL'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Supported versions and upgrades','Versi yang didukung dan upgrade'))+'</h2>'+
'<div class="grid" style="grid-template-columns:1fr 1fr">'+
'<div>'+table([T('Major','Mayor'),T('Current minor','Minor saat ini'),T('Status','Status')],[
['19','19.0','<span class="tag warn">Preview</span>'],
['18','18.6','<span class="tag ok">GA</span>'],['17','17.11','<span class="tag ok">GA</span>'],['16','16.15','<span class="tag ok">GA</span>'],
['15','15.19','<span class="tag ok">GA</span>'],['14','14.24','<span class="tag ok">GA</span>'],
['13 / 12 / 11','13.23 / 12.22 / 11.22','<span class="tag">'+L(T('Extended Support','Extended Support'))+'</span>']
])+'</div><div>'+
card(T('Upgrade model','Model upgrade'), ul([
T('<b>Minor versions</b> are patched automatically during monthly service deployments, inside your maintenance window','<b>Versi minor</b> di-patch otomatis saat deployment bulanan, di dalam jendela pemeliharaan Anda'),
T('<b>In-place major version upgrade</b>, e.g. PG 11 → PG 16 (remove read replicas first)','<b>Upgrade versi mayor in-place</b>, mis. PG 11 → PG 16 (hapus read replica terlebih dahulu)'),
T('PG 19 preview regions: Canada Central, East Asia, East US, East US 2, West Central US','Region preview PG 19: Canada Central, East Asia, East US, East US 2, West Central US'),
T('PG 18 note: <code>io_method = io_uring</code> can\'t be configured','Catatan PG 18: <code>io_method = io_uring</code> tidak dapat dikonfigurasi'),
T('Microsoft employs full-time Postgres committers and contributors upstream','Microsoft mempekerjakan committer dan kontributor Postgres penuh waktu di upstream')
],'small'))+'</div></div>'+src([['Supported versions',U.pgver],['Read replicas',U.pgrr]]);}});
/* HA */
S.push({t:T('High availability','Ketersediaan tinggi'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('High availability: zone-redundant vs same-zone','Ketersediaan tinggi: zone-redundant vs same-zone'))+'</h2>'+
table(['',T('Zone-redundant HA','HA zone-redundant'),T('Same-zone (zonal) HA','HA same-zone (zonal)'),T('No HA','Tanpa HA')],[
[T('Standby placement','Penempatan standby'),T('Different AZ, same region','AZ berbeda, region sama'),T('Same AZ as primary','AZ yang sama dengan primer'),T('None','Tidak ada')],
['SLA','~99.99%','~99.95%',T('Lower','Lebih rendah')],
[T('Zone failure','Kegagalan zona'),T('Automatic failover in 60–120 s, zero data loss','Failover otomatis 60–120 dtk, tanpa kehilangan data'),T('Recover with point-in-time restore to another zone','Pulihkan dengan point-in-time restore ke zona lain'),T('Restart / reprovision VM','Restart / provisioning ulang VM')],
[T('Latency','Latensi'),T('Extra cross-AZ round trip on commit','Tambahan round trip lintas AZ saat commit'),T('Lowest network latency','Latensi jaringan terendah'),'—'],
[T('Backup storage','Storage backup'),'ZRS','LRS','LRS / ZRS']
])+
'<div class="grid g3" style="margin-top:14px">'+
card(T('Behaviour','Perilaku'), ul([T('Synchronous commit to primary + standby','Commit sinkron ke primer + standby'),T('Standby is <b>not readable</b>; one standby only','Standby <b>tidak bisa dibaca</b>; hanya satu standby'),T('Clients use the same hostname after failover (DNS update)','Klien memakai hostname yang sama setelah failover (pembaruan DNS)')],'xs'))+
card(T('Failover modes','Mode failover'), ul([T('<b>Planned</b>: maintenance and minor upgrades run on standby first','<b>Terencana</b>: pemeliharaan dan upgrade minor dijalankan di standby dulu'),T('<b>Unplanned</b>: automatic on hardware, network or software faults','<b>Tak terencana</b>: otomatis saat gangguan hardware, jaringan, atau software'),T('<b>Forced</b>: test failover under production load','<b>Paksa</b>: uji failover dengan beban produksi')],'xs'))+
card(T('Tuning tips','Tips penyetelan'), ul([T('HA needs 4 each of <code>max_replication_slots</code> and <code>max_wal_senders</code> on top of replicas/slots','HA butuh masing-masing 4 <code>max_replication_slots</code> dan <code>max_wal_senders</code> di luar replika/slot'),T('Run <code>ANALYZE</code> after failover','Jalankan <code>ANALYZE</code> setelah failover'),T('PG17+: <code>sync_replication_slots</code> keeps logical slots across failover','PG17+: <code>sync_replication_slots</code> menjaga slot logical saat failover')],'xs'))+
'</div>'+src([['High availability',U.pgha]]);}});
/* Planned failover flow */
S.push({t:T('Failover workflow','Alur failover'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Inside a planned failover','Di balik failover terencana'))+'</h2>'+
'<div class="grid g2"><div><ol class="steps">'+[
T('Standby catches up with the primary','Standby mengejar ketertinggalan dari primer'),
T('Monitoring starts the failover workflow','Sistem monitoring memulai alur failover'),
T('<b>Writes blocked</b> when standby is near the primary LSN','<b>Penulisan diblokir</b> saat standby mendekati LSN primer'),
T('<b>Standby promoted</b> to an independent server','<b>Standby dipromosikan</b> menjadi server mandiri'),
T('<b>DNS updated</b> to the new primary IP','<b>DNS diperbarui</b> ke IP primer baru'),
T('App reconnects with the same server name','Aplikasi tersambung kembali dengan nama server yang sama')
].map(function(x){return '<li>'+L(x)+'</li>';}).join('')+'</ol></div><div>'+
card(T('What it means for applications','Dampaknya bagi aplikasi'), ul([
T('Application downtime is only <b>steps 3–5</b>; a new standby (and log catch-up from Azure Blob) happens in the background','Downtime aplikasi hanya pada <b>langkah 3–5</b>; standby baru (dan pemulihan log dari Azure Blob) berjalan di latar belakang'),
T('Measure downtime from the <b>client</b> side, not the end-to-end operation time','Ukur downtime dari sisi <b>klien</b>, bukan durasi operasi end-to-end'),
T('Wait 15–20 min between test failovers','Tunggu 15–20 menit di antara uji failover'),
T('Standby replays WAL at ~40 MB/s (up to 200 MB/s on larger SKUs); heavy write load can lengthen failover beyond 120 s','Standby memutar ulang WAL ~40 MB/dtk (hingga 200 MB/dtk pada SKU besar); beban tulis berat dapat memperpanjang failover di atas 120 dtk'),
T('Scale compute/storage applies to standby first, then primary, with short downtime','Skala compute/storage diterapkan ke standby dulu, lalu primer, dengan downtime singkat')
],'small'))+'</div></div>'+src([['High availability',U.pgha]]);}});
/* Read replicas */
S.push({t:T('Read replicas','Read replica'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Read scale-out and DR with read replicas','Skala baca dan DR dengan read replica'))+'</h2>'+
'<div class="grid g4" style="margin-bottom:16px">'+
'<div class="card"><div class="stat">5</div><div class="statlbl">'+L(T('Replicas per source','Replika per sumber'))+'</div></div>'+
'<div class="card"><div class="stat">30</div><div class="statlbl">'+L(T('With 2-level cascading','Dengan cascading 2 level'))+'</div></div>'+
'<div class="card"><div class="stat">Async</div><div class="statlbl">'+L(T('Native physical streaming replication','Replikasi streaming fisik native'))+'</div></div>'+
'<div class="card"><div class="stat">'+L(T('Geo','Geo'))+'</div><div class="statlbl">'+L(T('Same or cross-region','Region sama atau lintas region'))+'</div></div></div>'+
'<div class="grid g2">'+card(T('Design points','Poin desain'), ul([
T('Offload BI/reporting reads; promote a cross-region replica for disaster recovery','Pindahkan beban baca BI/pelaporan; promosikan replika lintas region untuk disaster recovery'),
T('Same-region replicas use snapshots (creation time independent of size); geo-replicas use base backup','Replika satu region memakai snapshot (waktu pembuatan tidak tergantung ukuran); geo-replica memakai base backup'),
T('<b>Virtual endpoints</b> keep stable read-write / read-only hostnames across promotion','<b>Virtual endpoint</b> menjaga hostname read-write / read-only tetap stabil saat promosi'),
T('General Purpose and Memory Optimized only (not Burstable)','Hanya General Purpose dan Memory Optimized (bukan Burstable)')],'small'))+
card(T('Watch-outs','Hal yang perlu diwaspadai'), ul([
T('Lag is usually seconds but can reach hours under heavy writes','Lag biasanya hitungan detik, tetapi bisa mencapai jam saat beban tulis berat'),
T('Inactive slots accumulate WAL on the primary → monitor <i>Read Replica Lag</i> and <i>Transaction Log Storage Used</i>','Slot tidak aktif menumpuk WAL di primer → pantau <i>Read Replica Lag</i> dan <i>Transaction Log Storage Used</i>'),
T('Replica compute/storage ≥ primary; scale replicas up first','Compute/storage replika ≥ primer; naikkan replika terlebih dahulu'),
T('No backups or HA on replicas','Tidak ada backup atau HA pada replika')],'small'))+'</div>'+src([['Read replicas',U.pgrr]]);}});
/* Backup & security */
