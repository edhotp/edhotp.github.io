S.push({t:T('Backup, security & networking','Backup, keamanan & jaringan'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Backup, security and networking','Backup, keamanan, dan jaringan'))+'</h2>'+
'<div class="grid g3">'+
card(T('Backup &amp; restore','Backup &amp; restore'), ul([
T('Automatic backups on zone-redundant storage (ZRS) where available','Backup otomatis di zone-redundant storage (ZRS) jika tersedia'),
T('Retention 7 days default, up to 35 days','Retensi default 7 hari, hingga 35 hari'),
T('Point-in-time restore to a new server; protects against logical errors (dropped tables) that HA would replicate','Point-in-time restore ke server baru; melindungi dari kesalahan logis (tabel terhapus) yang ikut direplikasi HA'),
T('Geo-redundant backup in supported regions','Backup geo-redundant di region yang didukung'),
T('All backups encrypted with AES-256','Semua backup dienkripsi dengan AES-256')],'xs'))+
card(T('Data protection','Perlindungan data'), ul([
T('FIPS 140-2 validated module encrypts data at rest, backups and temp files (AES-256)','Modul tervalidasi FIPS 140-2 mengenkripsi data at rest, backup, dan file temp (AES-256)'),
T('System-managed keys by default; customer-managed keys supported','Kunci dikelola sistem secara default; customer-managed key didukung'),
T('TLS enforced by default; TLS 1.2 and later','TLS diwajibkan secara default; TLS 1.2 ke atas'),
T('PostgreSQL or Microsoft Entra authentication','Autentikasi PostgreSQL atau Microsoft Entra')],'xs'))+
card(T('Networking','Jaringan'), ul([
T('<b>Private access (VNet integration)</b>: reachable only via private IPs; public access denied','<b>Akses privat (integrasi VNet)</b>: hanya bisa dijangkau lewat IP privat; akses publik ditolak'),
T('<b>Public access</b> with firewall rules, optionally with <b>private endpoints</b>','<b>Akses publik</b> dengan aturan firewall, opsional dengan <b>private endpoint</b>'),
T('HA zones must stay within one model (VNet, or public + private endpoints)','Zona HA harus berada dalam satu model (VNet, atau publik + private endpoint)'),
T('Replicas need port 5432 both ways and access to WAL archive storage','Replika butuh port 5432 dua arah dan akses ke storage arsip WAL')],'xs'))+
'</div>'+src([['Overview',U.pgov],['High availability',U.pgha],['Read replicas',U.pgrr]]);}});
/* Operations */
S.push({t:T('Operations & performance','Operasional & performa'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Operations, monitoring and connection pooling','Operasional, monitoring, dan connection pooling'))+'</h2>'+
'<div class="grid g2">'+
card(T('Managed maintenance','Pemeliharaan terkelola'), ul([
T('Automated patching of hardware, OS and engine, including minor versions','Patching otomatis hardware, OS, dan engine, termasuk versi minor'),
T('System-managed or <b>custom 60-minute window</b> on your preferred day; default window 11 PM–7 AM local','Jendela dikelola sistem atau <b>jendela kustom 60 menit</b> di hari pilihan; default 23.00–07.00 waktu lokal'),
T('Roughly monthly release cadence','Siklus rilis kira-kira bulanan')],'small'))+
card(T('Built-in PgBouncer','PgBouncer bawaan'), ul([
T('Enable and connect through the same hostname on <b>port 6432</b>','Aktifkan dan sambungkan melalui hostname yang sama di <b>port 6432</b>'),
T('Elastic clusters: PgBouncer on <b>port 8432</b>','Elastic cluster: PgBouncer di <b>port 8432</b>')],'small'))+
card(T('Monitoring &amp; alerting','Monitoring &amp; alerting'), ul([
T('Azure Monitor metrics at 1-minute granularity, 30 days of history','Metrik Azure Monitor per 1 menit, histori 30 hari'),
T('Host metrics, slow query logs, alerts on any metric','Metrik host, log slow query, alert pada metrik apa pun'),
T('Enhanced metrics via <code>metrics.collector_database_activity = on</code>','Metrik lanjutan via <code>metrics.collector_database_activity = on</code>'),
T('HA health status through Resource Health','Status kesehatan HA melalui Resource Health')],'small'))+
card(T('Scale','Skala'), ul([
T('Scale vCores and switch tiers in seconds-to-minutes','Skalakan vCore dan pindah tier dalam hitungan detik hingga menit'),
T('Scale storage up and tune IOPS (SSD v2) independently','Naikkan storage dan atur IOPS (SSD v2) secara terpisah'),
T('Scale out with read replicas or elastic clusters','Scale-out dengan read replica atau elastic cluster')],'small'))+
'</div>'+src([['Overview',U.pgov],['High availability',U.pgha],['Read replicas',U.pgrr]]);}});
/* Elastic clusters */
S.push({t:T('Elastic clusters','Elastic cluster'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Elastic clusters: managed Citus for horizontal sharding','Elastic cluster: Citus terkelola untuk sharding horizontal'))+'</h2>'+
'<div class="grid g2"><div>'+ul([
T('Managed open-source <b>Citus</b> extension; multiple flexible servers (nodes) managed as one resource','Ekstensi open-source <b>Citus</b> terkelola; beberapa flexible server (node) dikelola sebagai satu resource'),
T('<b>Shared-nothing</b> architecture; scale by adding nodes and rebalancing <b>online</b>','Arsitektur <b>shared-nothing</b>; skala dengan menambah node dan rebalancing secara <b>online</b>'),
T('Two sharding models: <b>row-based</b> (distribution column hashed into shards) and <b>schema-based</b> (per-tenant schemas)','Dua model sharding: <b>row-based</b> (kolom distribusi di-hash ke shard) dan <b>schema-based</b> (skema per tenant)'),
T('Queries routed to one node or parallelized across nodes using metadata (<code>pg_dist_node</code>, <code>pg_dist_shard</code>)','Query diarahkan ke satu node atau diparalelkan ke banyak node berdasarkan metadata (<code>pg_dist_node</code>, <code>pg_dist_shard</code>)'),
T('DML on any node (port 7432); <b>DDL and cluster-wide operations on port 5432</b> (coordinator)','DML di node mana pun (port 7432); <b>DDL dan operasi seluruh cluster di port 5432</b> (koordinator)'),
T('All nodes share the same compute and storage tier','Semua node memakai tier compute dan storage yang sama')
],'small')+'</div><div><div class="code"><span class="c">-- Row-based sharding</span>\n<span class="k">SELECT</span> create_distributed_table(\n  <span class="s">\'events\'</span>, <span class="s">\'tenant_id\'</span>);\n\n<span class="c">-- Schema-based sharding</span>\n<span class="k">SET</span> citus.enable_schema_based_sharding <span class="k">TO</span> on;\n<span class="k">CREATE SCHEMA</span> tenant_42;\n\n<span class="c">-- Inspect shard placement</span>\n<span class="k">SELECT</span> nodeid, nodename, nodeport\n<span class="k">FROM</span> pg_dist_node;</div>'+
'<p style="margin-top:12px;font-size:14px;color:var(--muted)">'+L(T('Illustrative Citus syntax; see the open-source Citus docs for details.','Contoh sintaks Citus; lihat dokumentasi open-source Citus untuk detail.'))+'</p></div></div>'+src([['Elastic clusters',U.pgec],['Overview',U.pgov]]);}});
/* AI on Flexible */
S.push({t:T('AI on Flexible Server','AI di Flexible Server'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Generative AI and vector search','Generative AI dan vector search'))+'</h2>'+
'<div class="grid g3">'+
card(T('pgvector','pgvector'), '<p>'+L(T('Turns PostgreSQL into a vector database: store embeddings and run cosine / Euclidean similarity search next to relational data.','Menjadikan PostgreSQL database vektor: simpan embedding dan jalankan pencarian kemiripan cosine / Euclidean bersama data relasional.'))+'</p>')+
card(T('azure_ai extension','Ekstensi azure_ai'), '<p>'+L(T('Calls Azure OpenAI / Foundry models from SQL to generate embeddings and enrich data in-database.','Memanggil model Azure OpenAI / Foundry dari SQL untuk membuat embedding dan memperkaya data di dalam database.'))+'</p>')+
card(T('DiskANN (pg_diskann)','DiskANN (pg_diskann)'), '<p>'+L(T('Microsoft\'s scalable ANN index for high-recall, low-latency vector search (not supported on Cobalt 200 SKUs).','Indeks ANN skalabel Microsoft untuk vector search ber-recall tinggi dan latensi rendah (tidak didukung di SKU Cobalt 200).'))+'</p>')+
'</div><div class="grid g2" style="margin-top:16px">'+
card(T('Scenarios','Skenario'), ul([T('Semantic search and RAG','Semantic search dan RAG'),T('Recommendation systems','Sistem rekomendasi'),T('Chatbots and virtual assistants','Chatbot dan asisten virtual'),T('Clustering and customer segmentation','Clustering dan segmentasi pelanggan')],'small'))+
'<div class="code"><span class="k">CREATE EXTENSION</span> vector;\n<span class="k">CREATE EXTENSION</span> azure_ai;\n<span class="k">CREATE TABLE</span> docs(id <span class="k">bigserial</span>, body text,\n  emb vector(1536));\n<span class="k">SELECT</span> id <span class="k">FROM</span> docs\n<span class="k">ORDER BY</span> emb &lt;=&gt; <span class="s">:query_embedding</span>\n<span class="k">LIMIT</span> 5;</div>'+
'</div>'+src([['Generative AI',U.pgai],['Overview',U.pgov]]);}});
/* Migration */
