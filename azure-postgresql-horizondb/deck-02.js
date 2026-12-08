S.push({t:T('Relational options','Pilihan relasional'), h:function(){return '<div class="kicker">Azure Databases</div><h2>'+L(T('Relational database services on Azure','Layanan database relasional di Azure'))+'</h2>'+
table([T('Service','Layanan'),T('Best for','Paling cocok untuk'),T('Key features','Fitur utama')],[
['Azure SQL Database',T('Cloud-native apps','Aplikasi cloud-native'),T('Managed SQL Server engine, elastic pools, Hyperscale, built-in HA','Engine SQL Server terkelola, elastic pool, Hyperscale, HA bawaan')],
['Azure SQL Managed Instance',T('Lift-and-shift of SQL Server','Lift-and-shift SQL Server'),T('Near-complete SQL Server compatibility, VNet, auditing','Kompatibilitas SQL Server hampir penuh, VNet, auditing')],
['SQL Database Hyperscale',T('Massive, read-heavy workloads','Beban kerja masif dan banyak baca'),T('Fast autoscaling, rapid backups, geo-replication','Autoscaling cepat, backup cepat, geo-replication')],
['<span style="color:var(--accent2)">Azure Database for PostgreSQL</span>',T('Open-source and analytics workloads','Beban kerja open-source dan analitik'),T('Open-source extensions (PostGIS…), elastic clusters, flexible deployment','Ekstensi open-source (PostGIS…), elastic cluster, deployment fleksibel')],
['<span style="color:var(--accent2)">Azure HorizonDB</span>',T('Mission-critical, AI-ready PostgreSQL','PostgreSQL mission-critical, siap AI'),T('Disaggregated compute/storage, database-as-a-log, up to 15 readers, built-in AI','Compute/storage terpisah, database-as-a-log, hingga 15 reader, AI bawaan')],
['Azure Database for MySQL',T('Lightweight web apps','Aplikasi web ringan'),T('Flexible Server, open-source compatibility, cost-effective','Flexible Server, kompatibel open-source, hemat biaya')],
['SQL Database in Fabric',T('OLTP inside Microsoft Fabric','OLTP di dalam Microsoft Fabric'),T('SQL Database engine integrated with Fabric, native vector search','Engine SQL Database terintegrasi Fabric, vector search native')]
])+src([['Understand data models',U.dm],['What is Azure HorizonDB?',U.hzov]]);}});
/* 6 Heuristics */
S.push({t:T('Choosing a model','Memilih model'), h:function(){return '<div class="kicker">Azure Databases</div><h2>'+L(T('Choosing among models: quick heuristics','Memilih model: heuristik cepat'))+'</h2>'+
'<div class="grid g2"><div>'+table([T('Need','Kebutuhan'),T('Prefer','Pilih')],[
[T('Strict multi-entity transactions','Transaksi multi-entitas yang ketat'),T('Relational','Relasional')],
[T('Evolving JSON aggregates','Agregat JSON yang terus berubah'),T('Document','Dokumen')],
[T('Ultra-low-latency lookups / caching','Lookup / caching latensi sangat rendah'),'Key-value'],
[T('Deep relationship traversal','Penelusuran relasi yang dalam'),'Graph'],
[T('High-ingest timestamped metrics','Metrik berstempel waktu dengan ingest tinggi'),'Time series'],
[T('Semantic / vector similarity','Kemiripan semantik / vektor'),'Vector search'],
[T('Massive historical scans','Pemindaian historis masif'),'Analytics / OLAP']
])+'</div><div>'+
card(T('Why PostgreSQL stands out','Mengapa PostgreSQL menonjol'), ul([
T('Relational + ACID with rich SQL and joins','Relasional + ACID dengan SQL dan join yang kaya'),
T('Multi-model through extensions: <b>pgvector</b>/<b>DiskANN</b> (vector), <b>PostGIS</b> (geo), <b>TimescaleDB</b> (time series on Flexible Server), <b>Apache AGE</b> (graph on HorizonDB)','Multi-model melalui ekstensi: <b>pgvector</b>/<b>DiskANN</b> (vektor), <b>PostGIS</b> (geo), <b>TimescaleDB</b> (time series di Flexible Server), <b>Apache AGE</b> (graph di HorizonDB)'),
T('Avoid premature fragmentation: use one service while it still meets performance, scale and governance goals','Hindari fragmentasi dini: gunakan satu layanan selama masih memenuhi target performa, skala, dan tata kelola')
],'small'))+'</div></div>'+src([['Understand data models',U.dm],['HorizonDB docs',U.hzdoc]]);}});
/* Section PG */
S.push(section('02', T('Azure Database for PostgreSQL flexible server','Azure Database for PostgreSQL flexible server'), T('Fully managed community PostgreSQL with granular control over configuration, availability and cost.','PostgreSQL komunitas yang dikelola penuh dengan kontrol granular atas konfigurasi, ketersediaan, dan biaya.')));
/* Overview */
S.push({t:T('Flexible Server overview','Ikhtisar Flexible Server'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Service overview','Ikhtisar layanan'))+'</h2>'+
'<div class="grid g4" style="margin-bottom:18px">'+
'<div class="card"><div class="stat">99.99%</div><div class="statlbl">'+L(T('SLA with zone-redundant HA','SLA dengan HA zone-redundant'))+'</div></div>'+
'<div class="card"><div class="stat">35 '+L(T('days','hari'))+'</div><div class="statlbl">'+L(T('Max backup retention (default 7)','Retensi backup maks (default 7)'))+'</div></div>'+
'<div class="card"><div class="stat">64 TiB</div><div class="statlbl">'+L(T('Max storage with Premium SSD v2','Storage maks dengan Premium SSD v2'))+'</div></div>'+
'<div class="card"><div class="stat">11–18</div><div class="statlbl">'+L(T('Major versions (+ PG 19 preview)','Versi mayor (+ PG 19 preview)'))+'</div></div></div>'+
'<div class="grid g2">'+card(T('What it is','Apa itu'), ul([
T('Fully managed service with granular control over database management functions and configuration settings','Layanan terkelola penuh dengan kontrol granular atas fungsi manajemen database dan pengaturan konfigurasi'),
T('Runs the <b>community</b> PostgreSQL engine: full application compatibility, minimal refactoring','Menjalankan engine PostgreSQL <b>komunitas</b>: kompatibilitas aplikasi penuh, refactoring minimal'),
T('Collocate the database with the client tier for lower latency','Tempatkan database berdekatan dengan tier klien untuk latensi lebih rendah')],'small'))+
card(T('Cost controls','Kontrol biaya'), ul([
T('<b>Stop/start</b> on demand: compute billing stops immediately; server stays stopped up to 7 days','<b>Stop/start</b> sesuai kebutuhan: tagihan compute langsung berhenti; server tetap berhenti hingga 7 hari'),
T('<b>Burstable</b> tier for workloads that don\'t need full compute continuously','Tier <b>Burstable</b> untuk beban kerja yang tidak butuh compute penuh terus-menerus'),
T('Start small and scale compute in seconds as the solution grows','Mulai kecil dan skalakan compute dalam hitungan detik seiring pertumbuhan solusi')],'small'))+'</div>'+
src([['Overview',U.pgov],['High availability',U.pgha],['Storage',U.pgst],['Versions',U.pgver]]);}});
/* Architecture diagram */
