S.push({t:T('Migration','Migrasi'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Migrating to Azure Database for PostgreSQL','Migrasi ke Azure Database for PostgreSQL'))+'</h2>'+
'<div class="grid g2">'+
card(T('Migration service (online / minimal downtime)','Migration service (online / downtime minimal)'), ul([
T('Built-in migration service in Azure Database for PostgreSQL / Azure Database Migration Service','Migration service bawaan Azure Database for PostgreSQL / Azure Database Migration Service'),
T('Seamless, simplified migrations with minimal downtime','Migrasi yang mulus dan sederhana dengan downtime minimal')]))+
card(T('Dump and restore (offline)','Dump dan restore (offline)'), ul([
T('<code>pg_dump</code> / <code>pg_restore</code>: fastest path when downtime is acceptable','<code>pg_dump</code> / <code>pg_restore</code>: jalur tercepat jika downtime dapat diterima'),
T('Also the documented path into Azure HorizonDB','Juga jalur terdokumentasi untuk masuk ke Azure HorizonDB')]))+
'</div><div class="card" style="margin-top:16px"><h3>'+L(T('Readiness checklist','Daftar periksa kesiapan'))+'</h3>'+ul([
T('Community engine → full app compatibility; check that required extensions are on the allow-list (<code>azure.extensions</code>)','Engine komunitas → kompatibilitas aplikasi penuh; pastikan ekstensi yang dibutuhkan ada di allow-list (<code>azure.extensions</code>)'),
T('Finish bulk loads before creating read replicas; size storage/IOPS for the load window','Selesaikan bulk load sebelum membuat read replica; sesuaikan storage/IOPS untuk jendela pemuatan'),
T('Pick region capabilities up front (zone-redundant HA, SKU families, geo-backup), e.g. <b>Indonesia Central</b> supports zone-redundant HA','Tentukan kapabilitas region sejak awal (HA zone-redundant, keluarga SKU, geo-backup), mis. <b>Indonesia Central</b> mendukung HA zone-redundant')
],'small')+'</div>'+src([['Overview',U.pgov],['Read replicas',U.pgrr],['HorizonDB docs',U.hzdoc]]);}});
/* Section HorizonDB */
S.push(section('03', T('Azure HorizonDB','Azure HorizonDB'), T('Cloud-native, fully managed, AI-ready database service built on PostgreSQL, for mission-critical workloads.','Layanan database cloud-native, dikelola penuh, siap AI, dibangun di atas PostgreSQL, untuk beban kerja mission-critical.')));
/* HorizonDB overview */
S.push({t:T('HorizonDB overview','Ikhtisar HorizonDB'), h:function(){return '<div class="kicker">Azure HorizonDB</div><h2>'+L(T('What is Azure HorizonDB?','Apa itu Azure HorizonDB?'))+'</h2>'+
'<p class="lead" style="margin-bottom:18px">'+L(T('Disaggregated compute and storage + a database-as-a-log design, delivering predictable performance, enterprise security, high availability and seamless scale, with full PostgreSQL compatibility.','Compute dan storage terpisah + desain database-as-a-log, menghadirkan performa yang dapat diprediksi, keamanan enterprise, ketersediaan tinggi, dan skala mulus, dengan kompatibilitas PostgreSQL penuh.'))+'</p>'+
'<div class="grid g4">'+
card(T('OLTP','OLTP'), '<p>'+L(T('High-throughput, low-latency transactions for LOB apps, e-commerce and SaaS back ends.','Transaksi throughput tinggi dan latensi rendah untuk aplikasi LOB, e-commerce, dan back end SaaS.'))+'</p>')+
card(T('AI apps','Aplikasi AI'), '<p>'+L(T('Native vector search and embeddings for RAG, recommendations and semantic search; AI model management and pipelines.','Vector search dan embedding native untuk RAG, rekomendasi, dan semantic search; manajemen model AI dan pipeline.'))+'</p>')+
card(T('Read scale-out','Skala baca'), '<p>'+L(T('Massive read scale-out over shared, zone-resilient data.','Skala baca masif di atas data bersama yang tahan zona.'))+'</p>')+
card(T('Hybrid / analytics','Hybrid / analitik'), '<p>'+L(T('Mirror transactional data to Microsoft Fabric OneLake to combine with analytics.','Mirror data transaksional ke Microsoft Fabric OneLake untuk digabung dengan analitik.'))+'</p>')+
'</div>'+src([['What is Azure HorizonDB?',U.hzov],['HorizonDB docs',U.hzdoc]]);}});
/* HorizonDB architecture diagram */
