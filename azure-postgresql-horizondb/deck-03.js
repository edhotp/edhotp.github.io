S.push({t:T('Flexible Server architecture','Arsitektur Flexible Server'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Architecture: compute separated from storage','Arsitektur: compute terpisah dari storage'))+'</h2>'+
'<div class="grid" style="grid-template-columns:1.25fr 1fr;align-items:start">'+
'<svg viewBox="0 0 640 400" width="640" height="400" role="img" aria-label="Flexible Server zone-redundant HA architecture">'+
'<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#50e6ff"/></marker></defs>'+
'<rect x="250" y="8" width="140" height="40" rx="8" fill="#132f57" stroke="#3aa0ff"/><text x="320" y="33" fill="#eaf2ff" font-size="14" text-anchor="middle">'+L(T('Application','Aplikasi'))+'</text>'+
'<rect x="10" y="70" width="300" height="320" rx="12" fill="none" stroke="#244a7a" stroke-dasharray="6 5"/><text x="22" y="92" fill="#a9bddb" font-size="13">'+L(T('Availability zone 1','Availability zone 1'))+'</text>'+
'<rect x="330" y="70" width="300" height="320" rx="12" fill="none" stroke="#244a7a" stroke-dasharray="6 5"/><text x="342" y="92" fill="#a9bddb" font-size="13">'+L(T('Availability zone 2','Availability zone 2'))+'</text>'+
'<rect x="40" y="110" width="240" height="96" rx="10" fill="#0f2747" stroke="#3aa0ff"/><text x="160" y="136" fill="#fff" font-size="15" font-weight="600" text-anchor="middle">'+L(T('Primary server','Server primer'))+'</text><text x="160" y="160" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('PostgreSQL in a container','PostgreSQL dalam container'))+'</text><text x="160" y="180" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('on a Linux VM','di VM Linux'))+'</text>'+
'<rect x="360" y="110" width="240" height="96" rx="10" fill="#0f2747" stroke="#5fd39a"/><text x="480" y="136" fill="#fff" font-size="15" font-weight="600" text-anchor="middle">'+L(T('Warm standby','Standby hangat'))+'</text><text x="480" y="160" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('Same vCores, storage, network','vCore, storage, jaringan sama'))+'</text><text x="480" y="180" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('Not readable','Tidak bisa dibaca'))+'</text>'+
'<rect x="40" y="270" width="240" height="90" rx="10" fill="#0b1d36" stroke="#244a7a"/><text x="160" y="298" fill="#fff" font-size="14" text-anchor="middle">'+L(T('Azure storage (LRS)','Azure storage (LRS)'))+'</text><text x="160" y="320" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('3 synchronous copies','3 salinan sinkron'))+'</text><text x="160" y="340" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('data files + WAL','file data + WAL'))+'</text>'+
'<rect x="360" y="270" width="240" height="90" rx="10" fill="#0b1d36" stroke="#244a7a"/><text x="480" y="298" fill="#fff" font-size="14" text-anchor="middle">'+L(T('Azure storage (LRS)','Azure storage (LRS)'))+'</text><text x="480" y="320" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('3 synchronous copies','3 salinan sinkron'))+'</text><text x="480" y="340" fill="#a9bddb" font-size="12.5" text-anchor="middle">'+L(T('standby data + WAL','data standby + WAL'))+'</text>'+
'<line x1="300" y1="48" x2="170" y2="108" stroke="#50e6ff" stroke-width="2" marker-end="url(#ar)"/>'+
'<line x1="282" y1="158" x2="356" y2="158" stroke="#50e6ff" stroke-width="2.5" marker-end="url(#ar)"/><text x="320" y="148" fill="#50e6ff" font-size="11.5" text-anchor="middle">'+L(T('sync WAL','WAL sinkron'))+'</text>'+
'<line x1="160" y1="208" x2="160" y2="266" stroke="#3aa0ff" stroke-width="2" marker-end="url(#ar)"/><line x1="480" y1="208" x2="480" y2="266" stroke="#3aa0ff" stroke-width="2" marker-end="url(#ar)"/>'+
'</svg>'+
'<div>'+ul([
T('Database engine runs in a <b>container inside a Linux VM</b>; data files live on Azure storage','Engine database berjalan di <b>container di dalam VM Linux</b>; file data berada di Azure storage'),
T('Storage keeps <b>three locally redundant synchronous copies</b>','Storage menyimpan <b>tiga salinan sinkron redundan lokal</b>'),
T('Zone-redundant HA provisions a <b>warm standby</b> in another AZ with synchronous replication → zero data loss','HA zone-redundant menyediakan <b>standby hangat</b> di AZ lain dengan replikasi sinkron → tanpa kehilangan data'),
T('A <b>WAL replica server</b> in a separate AZ maintains commit quorum if the standby is temporarily unavailable','<b>Server replika WAL</b> di AZ terpisah menjaga kuorum commit saat standby sementara tidak tersedia'),
T('Without HA: the service restarts a crashed server and can move it to a new VM, re-attaching the storage','Tanpa HA: layanan me-restart server yang crash dan dapat memindahkannya ke VM baru dengan memasang ulang storage')
],'small')+'</div></div>'+src([['Overview',U.pgov],['High availability',U.pgha]]);}});
/* Compute */
S.push({t:T('Compute tiers & SKUs','Tier compute & SKU'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Compute: tiers and processor families','Compute: tier dan keluarga prosesor'))+'</h2>'+
'<div class="grid g3">'+
card(T('Burstable','Burstable'), '<p>'+L(T('Low-cost dev/test and low-concurrency workloads that don\'t need continuous full compute. Burstable v2 (Basv2) in many regions.','Dev/test berbiaya rendah dan beban kerja konkurensi rendah yang tidak butuh compute penuh terus-menerus. Burstable v2 (Basv2) di banyak region.'))+'</p><p><span class="tag warn">'+L(T('No zone-redundant HA, no read replicas','Tanpa HA zone-redundant, tanpa read replica'))+'</span></p>')+
card(T('General Purpose','General Purpose'), '<p>'+L(T('Production workloads needing high concurrency, scale and predictable performance.','Beban kerja produksi yang butuh konkurensi tinggi, skala, dan performa yang dapat diprediksi.'))+'</p>')+
card(T('Memory Optimized','Memory Optimized'), '<p>'+L(T('Memory-intensive production databases, large working sets and high connection counts.','Database produksi intensif memori, working set besar, dan jumlah koneksi tinggi.'))+'</p>')+
'</div><div class="grid g2" style="margin-top:16px">'+
card(T('V6 SKU family (GA) · Intel &amp; AMD','Keluarga SKU V6 (GA) · Intel &amp; AMD'), ul([
T('General Purpose and Memory Optimized tiers','Tier General Purpose dan Memory Optimized'),
T('<b>Diskless</b>: cost-efficient transactional workloads','<b>Diskless</b>: beban kerja transaksional yang hemat biaya'),
T('<b>Local temporary SSD</b>: heavy sorting, complex queries, analytics','<b>SSD temporer lokal</b>: sorting berat, query kompleks, analitik'),
T('Limitation: can\'t scale from V6 to Burstable','Batasan: tidak bisa skala dari V6 ke Burstable')],'small'))+
card(T('Cobalt 200 Arm64 (GA)','Cobalt 200 Arm64 (GA)'), ul([
T('Microsoft\'s 2nd-gen custom Arm processor (Neoverse)','Prosesor Arm kustom generasi ke-2 Microsoft (Neoverse)'),
T('<b>Dpsv7</b> General Purpose · <b>Epsv7</b> Memory Optimized','<b>Dpsv7</b> General Purpose · <b>Epsv7</b> Memory Optimized'),
T('Limits: no scaling to Burstable, no elastic clusters, no <code>pg_diskann</code>','Batasan: tidak bisa ke Burstable, tanpa elastic cluster, tanpa <code>pg_diskann</code>')],'small'))+
'</div>'+src([['Overview',U.pgov],['Read replicas',U.pgrr],['High availability',U.pgha]]);}});
/* Storage */
S.push({t:T('Storage','Storage'), h:function(){return '<div class="kicker">PostgreSQL Flexible Server</div><h2>'+L(T('Storage: Premium SSD vs Premium SSD v2','Storage: Premium SSD vs Premium SSD v2'))+'</h2>'+
'<div class="grid" style="grid-template-columns:1.1fr 1fr">'+
'<div>'+table(['',T('Premium SSD v2','Premium SSD v2'),T('Premium SSD','Premium SSD')],[
[T('Max disk size','Ukuran disk maks'),'65,536 GiB (64 TiB)','32,767 GiB'],
[T('Max IOPS','IOPS maks'),'80,000','20,000'],
[T('Max throughput','Throughput maks'),'1,200 MB/s','900 MB/s'],
[T('Sizing','Ukuran'),T('Any size, 1 GiB steps; tune IOPS/throughput anytime','Ukuran bebas, kelipatan 1 GiB; atur IOPS/throughput kapan saja'),T('Fixed tiers','Tier tetap')],
[T('Free baseline','Baseline gratis'),T('3,000 IOPS (12,000 from 512 GiB); 125 MB/s (500 MB/s over 400 GiB)','3.000 IOPS (12.000 mulai 512 GiB); 125 MB/s (500 MB/s di atas 400 GiB)'),T('IOPS scale with disk size','IOPS mengikuti ukuran disk')],
[T('Autogrow','Autogrow'),T('Public preview','Public preview'),T('Available','Tersedia')]
])+'</div><div>'+
card(T('Operational notes','Catatan operasional'), ul([
T('Premium SSD v2 generally gives the <b>best price-performance</b> for most general-purpose workloads','Premium SSD v2 umumnya memberi <b>harga-performa terbaik</b> untuk sebagian besar beban kerja umum'),
T('Storage can only scale <b>up</b>, never down','Storage hanya bisa dinaikkan, <b>tidak bisa diturunkan</b>'),
T('Server switches to <b>read-only</b> at 95% usage or &lt; 5 GiB free; use autogrow and alerts on storage_percentage','Server beralih ke <b>read-only</b> pada penggunaan 95% atau sisa &lt; 5 GiB; gunakan autogrow dan alert storage_percentage'),
T('VM size also caps IOPS: small vCore counts may not use all provisioned IOPS','Ukuran VM juga membatasi IOPS: jumlah vCore kecil mungkin tidak memakai semua IOPS yang disediakan')
],'small'))+'</div></div>'+src([['Storage options',U.pgst]]);}});
