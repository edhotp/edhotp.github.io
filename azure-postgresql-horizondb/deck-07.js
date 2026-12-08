S.push({t:T('HorizonDB architecture','Arsitektur HorizonDB'), h:function(){return '<div class="kicker">Azure HorizonDB</div><h2>'+L(T('Architecture: disaggregated + database-as-a-log','Arsitektur: terpisah + database-as-a-log'))+'</h2>'+
'<div class="grid" style="grid-template-columns:1.3fr 1fr;align-items:start">'+
'<svg viewBox="0 0 660 420" width="660" height="420" role="img" aria-label="HorizonDB architecture">'+
'<defs><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#50e6ff"/></marker></defs>'+
'<rect x="40" y="6" width="250" height="36" rx="8" fill="#132f57" stroke="#3aa0ff"/><text x="165" y="29" fill="#eaf2ff" font-size="13" text-anchor="middle">'+L(T('Read-write endpoint','Endpoint read-write'))+'</text>'+
'<rect x="370" y="6" width="250" height="36" rx="8" fill="#132f57" stroke="#a78bfa"/><text x="495" y="29" fill="#eaf2ff" font-size="13" text-anchor="middle">'+L(T('Read-only endpoint (load balanced)','Endpoint read-only (load balanced)'))+'</text>'+
'<rect x="10" y="62" width="640" height="120" rx="12" fill="rgba(58,160,255,.06)" stroke="#244a7a"/><text x="22" y="80" fill="#a9bddb" font-size="12">'+L(T('Stateless compute · read-write pool','Compute stateless · read-write pool'))+'</text>'+
'<rect x="40" y="92" width="170" height="74" rx="10" fill="#0f2747" stroke="#3aa0ff"/><text x="125" y="120" fill="#fff" font-size="14" font-weight="600" text-anchor="middle">'+L(T('Writer node','Node writer'))+'</text><text x="125" y="142" fill="#a9bddb" font-size="11.5" text-anchor="middle">'+L(T('memory + NVMe cache','memori + cache NVMe'))+'</text>'+
'<rect x="250" y="92" width="170" height="74" rx="10" fill="#0f2747" stroke="#a78bfa"/><text x="335" y="120" fill="#fff" font-size="14" font-weight="600" text-anchor="middle">'+L(T('Reader node','Node reader'))+'</text><text x="335" y="142" fill="#a9bddb" font-size="11.5" text-anchor="middle">'+L(T('failover target','target failover'))+'</text>'+
'<rect x="460" y="92" width="170" height="74" rx="10" fill="#0f2747" stroke="#a78bfa"/><text x="545" y="120" fill="#fff" font-size="14" font-weight="600" text-anchor="middle">'+L(T('Reader node ×N','Node reader ×N'))+'</text><text x="545" y="142" fill="#a9bddb" font-size="11.5" text-anchor="middle">'+L(T('up to 15 readers','hingga 15 reader'))+'</text>'+
'<line x1="125" y1="42" x2="125" y2="90" stroke="#50e6ff" stroke-width="2" marker-end="url(#ar2)"/>'+
'<line x1="470" y1="42" x2="360" y2="90" stroke="#a78bfa" stroke-width="2" marker-end="url(#ar2)"/><line x1="520" y1="42" x2="540" y2="90" stroke="#a78bfa" stroke-width="2" marker-end="url(#ar2)"/>'+
'<rect x="40" y="220" width="250" height="62" rx="10" fill="#0b1d36" stroke="#50e6ff"/><text x="165" y="245" fill="#fff" font-size="14" font-weight="600" text-anchor="middle">'+L(T('WAL storage','WAL storage'))+'</text><text x="165" y="266" fill="#a9bddb" font-size="11.5" text-anchor="middle">'+L(T('low-latency durable log · commit ack','log tahan lama latensi rendah · ack commit'))+'</text>'+
'<rect x="370" y="220" width="250" height="62" rx="10" fill="#0b1d36" stroke="#5fd39a"/><text x="495" y="245" fill="#fff" font-size="14" font-weight="600" text-anchor="middle">'+L(T('Shared data storage','Shared data storage'))+'</text><text x="495" y="266" fill="#a9bddb" font-size="11.5" text-anchor="middle">'+L(T('sharded pages, replicas across AZs','halaman di-shard, salinan lintas AZ'))+'</text>'+
'<line x1="110" y1="168" x2="110" y2="218" stroke="#50e6ff" stroke-width="2.5" marker-end="url(#ar2)"/><text x="118" y="198" fill="#50e6ff" font-size="11.5">'+L(T('WAL only','hanya WAL'))+'</text>'+
'<line x1="292" y1="251" x2="366" y2="251" stroke="#50e6ff" stroke-width="2" marker-end="url(#ar2)"/><text x="330" y="243" fill="#50e6ff" font-size="11" text-anchor="middle">'+L(T('filtered WAL','WAL terfilter'))+'</text>'+
'<path d="M240,222 C300,190 330,190 335,170" stroke="#a78bfa" stroke-width="1.8" fill="none" marker-end="url(#ar2)"/><text x="262" y="200" fill="#a78bfa" font-size="11">'+L(T('WAL stream','aliran WAL'))+'</text>'+
'<path d="M495,218 C495,195 545,190 545,170" stroke="#5fd39a" stroke-width="1.8" fill="none" stroke-dasharray="5 4" marker-end="url(#ar2)"/><text x="552" y="200" fill="#5fd39a" font-size="11">'+L(T('page reads','baca halaman'))+'</text>'+
'<rect x="40" y="320" width="580" height="62" rx="10" fill="#0b1d36" stroke="#244a7a"/><text x="330" y="346" fill="#fff" font-size="14" font-weight="600" text-anchor="middle">'+L(T('Azure Blob storage (ZRS)','Azure Blob storage (ZRS)'))+'</text><text x="330" y="367" fill="#a9bddb" font-size="11.5" text-anchor="middle">'+L(T('data pages + archived WAL · snapshot backups · PITR','halaman data + arsip WAL · backup snapshot · PITR'))+'</text>'+
'<line x1="165" y1="284" x2="165" y2="318" stroke="#3aa0ff" stroke-width="2" marker-end="url(#ar2)"/><line x1="495" y1="284" x2="495" y2="318" stroke="#3aa0ff" stroke-width="2" marker-end="url(#ar2)"/>'+
'<text x="330" y="408" fill="#a9bddb" font-size="11.5" text-anchor="middle">'+L(T('All storage layers are zone-resilient by default','Semua lapisan storage tahan zona secara default'))+'</text>'+
'</svg><div>'+ul([
T('<b>Stateless compute</b>: scale vCores/memory independently of storage','<b>Compute stateless</b>: skala vCore/memori terpisah dari storage'),
T('<b>Only WAL</b> is written from compute to storage; data pages are never written by compute nodes','<b>Hanya WAL</b> yang ditulis dari compute ke storage; halaman data tidak pernah ditulis oleh node compute'),
T('Storage nodes rebuild pages by applying WAL → no checkpoint I/O bottleneck, less write amplification, predictable write latency at any size','Node storage membangun ulang halaman dengan menerapkan WAL → tanpa bottleneck I/O checkpoint, write amplification lebih kecil, latensi tulis stabil di ukuran berapa pun'),
T('New readers need <b>no data copy</b>; failover needs <b>no log rewind</b>','Reader baru <b>tanpa salin data</b>; failover <b>tanpa log rewind</b>'),
T('Full ACID guarantees','Jaminan ACID penuh')
],'small')+'</div></div>'+src([['What is Azure HorizonDB?',U.hzov]]);}});
/* Cluster model */
S.push({t:T('Cluster, pools, nodes, endpoints','Cluster, pool, node, endpoint'), h:function(){return '<div class="kicker">Azure HorizonDB</div><h2>'+L(T('Resource model: cluster → pools → nodes','Model resource: cluster → pool → node'))+'</h2>'+
'<div class="grid" style="grid-template-columns:1.15fr 1fr"><div>'+table([T('Component','Komponen'),T('Role','Peran'),T('Per cluster','Per cluster')],[
[T('Writer node','Node writer'),T('All writes (DML, DDL) and reads','Semua penulisan (DML, DDL) dan pembacaan'),T('1','1')],
[T('Reader node','Node reader'),T('Reads; failover target in read-write pool','Pembacaan; target failover di read-write pool'),T('Up to 15','Hingga 15')],
[T('Read-write pool','Read-write pool'),T('Writer + optional readers (portal: <code>defaultpool</code>)','Writer + reader opsional (portal: <code>defaultpool</code>)'),'1'],
[T('Read pool','Read pool'),T('Readers only, sized for reporting (not yet available)','Hanya reader, untuk pelaporan (belum tersedia)'),T('Up to 15','Hingga 15')],
[T('Read-write endpoint','Endpoint read-write'),T('Always the writer, also after failover','Selalu ke writer, juga setelah failover'),'1'],
[T('Read-only endpoint','Endpoint read-only'),T('Load-balances across the pool\'s readers','Load balancing ke reader di pool'),T('1 per pool','1 per pool')],
[T('Storage','Storage'),T('Single shared copy of the data','Satu salinan data bersama'),'1']
])+'</div><div>'+
card(T('What you manage at each level','Yang Anda kelola di tiap level'), ul([
T('<b>Cluster</b>: PG major version, PostgreSQL/Entra auth, public access, private endpoints, encryption, backup retention 1–35 days, geo-redundant backup, Fabric mirroring, logs, AI model management','<b>Cluster</b>: versi mayor PG, autentikasi PostgreSQL/Entra, akses publik, private endpoint, enkripsi, retensi backup 1–35 hari, backup geo-redundant, mirroring Fabric, log, manajemen model AI'),
T('<b>Compute pool</b>: AMD/Intel, generation, vCores, node count, HA, firewall rules, parameter group','<b>Compute pool</b>: AMD/Intel, generasi, vCore, jumlah node, HA, aturan firewall, parameter group'),
T('<b>Node</b>: fully managed by the service','<b>Node</b>: dikelola penuh oleh layanan'),
T('Major version, encryption type and geo-backup are <b>fixed at creation</b>','Versi mayor, tipe enkripsi, dan geo-backup <b>ditetapkan saat pembuatan</b>'),
T('Each node: <b>8 GB RAM + 32 GB NVMe SSD cache per vCore</b>','Setiap node: <b>RAM 8 GB + cache SSD NVMe 32 GB per vCore</b>')
],'xs'))+'</div></div>'+src([['What is Azure HorizonDB?',U.hzov]]);}});
/* Write flow */
