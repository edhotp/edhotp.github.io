var LANG = 'en';
function T(en, id){ return {en:en, id:id}; }
function L(x){ if(x==null) return ''; if(typeof x==='string') return x; return x[LANG]!=null ? x[LANG] : x.en; }
function ul(items, cls){ return '<ul'+(cls?' class="'+cls+'"':'')+'>'+items.map(function(i){return '<li>'+L(i)+'</li>';}).join('')+'</ul>'; }
function src(list){ return '<div class="src">'+L(T('Source: ','Sumber: '))+list.map(function(s){return '<a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a>';}).join(' · ')+'</div>'; }
function card(h, body){ return '<div class="card"><h3>'+L(h)+'</h3>'+body+'</div>'; }
function table(head, rows){ return '<table><thead><tr>'+head.map(function(h){return '<th>'+L(h)+'</th>';}).join('')+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+L(c)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table>'; }
var U = {
pgov:'https://learn.microsoft.com/azure/postgresql/overview',
pgha:'https://learn.microsoft.com/azure/postgresql/high-availability/concepts-high-availability',
pgst:'https://learn.microsoft.com/azure/postgresql/compute-storage/concepts-storage',
pgver:'https://learn.microsoft.com/azure/postgresql/configure-maintain/concepts-supported-versions',
pgrr:'https://learn.microsoft.com/azure/postgresql/read-replica/concepts-read-replicas',
pgec:'https://learn.microsoft.com/azure/postgresql/elastic-clusters/concepts-elastic-clusters',
pgai:'https://learn.microsoft.com/azure/postgresql/azure-ai/generative-ai-overview',
hzov:'https://learn.microsoft.com/azure/horizondb/overview/overview',
hzsec:'https://learn.microsoft.com/azure/horizondb/security/security-overview',
hzai:'https://learn.microsoft.com/azure/horizondb/ai/ai-functions',
hzdk:'https://learn.microsoft.com/azure/horizondb/ai/vector-index-diskann',
hzdoc:'https://learn.microsoft.com/azure/horizondb/',
dm:'https://learn.microsoft.com/azure/architecture/data-guide/technology-choices/understand-data-store-models'
};
var S = [];
/* 1 Title */
S.push({t:T('Title','Judul'), cls:'title-slide', h:function(){return ''+
'<div class="kicker">'+L(T('Technical deep dive','Pembahasan teknis mendalam'))+'</div>'+
'<h1>Azure Databases<br><span class="hl">PostgreSQL Flexible Server</span> &amp; <span class="hl">Azure HorizonDB</span></h1>'+
'<p class="lead">'+L(T('From the Azure data-store landscape to the architecture, availability, security, scale and AI capabilities of Azure\'s two managed PostgreSQL services.',
'Dari lanskap layanan data Azure hingga arsitektur, ketersediaan, keamanan, skalabilitas, dan kemampuan AI dari dua layanan PostgreSQL terkelola di Azure.'))+'</p>'+
'<div style="margin-top:26px"><span class="badge">Edhot Purwoko · Sr Solution Engineer, Microsoft Indonesia</span><span class="badge">'+L(T('Based on Microsoft Learn · December 2026','Berdasarkan Microsoft Learn · Desember 2026'))+'</span></div>'+
'<p style="margin-top:34px;color:var(--muted);font-size:15px">'+L(T('Press → / Space to advance · L to switch language · O for overview · F for fullscreen','Tekan → / Spasi untuk lanjut · L untuk ganti bahasa · O untuk ikhtisar · F untuk layar penuh'))+'</p>';}});
/* 2 Agenda */
S.push({t:T('Agenda','Agenda'), h:function(){return '<div class="kicker">'+L(T('Agenda','Agenda'))+'</div><h2>'+L(T('What we will cover','Yang akan kita bahas'))+'</h2>'+
'<div class="grid g3">'+
card(T('01 · Azure Databases','01 · Azure Databases'), ul([T('Data-store models and polyglot persistence','Model penyimpanan data dan polyglot persistence'),T('Relational service options on Azure','Pilihan layanan relasional di Azure'),T('How to choose a model','Cara memilih model')]))+
card(T('02 · PostgreSQL Flexible Server','02 · PostgreSQL Flexible Server'), ul([T('Architecture, compute and storage','Arsitektur, compute, dan storage'),T('HA, replicas, backup and DR','HA, replika, backup, dan DR'),T('Security, operations, elastic clusters, AI and migration','Keamanan, operasional, elastic cluster, AI, dan migrasi')]))+
card(T('03 · Azure HorizonDB','03 · Azure HorizonDB'), ul([T('Disaggregated compute/storage and database-as-a-log','Compute/storage terpisah dan database-as-a-log'),T('Clusters, pools, nodes, endpoints','Cluster, pool, node, endpoint'),T('HA, security, AI, limits and regions','HA, keamanan, AI, batasan, dan region')]))+
'</div><div class="grid g2" style="margin-top:16px">'+
card(T('04 · Side-by-side comparison','04 · Perbandingan berdampingan'), '<p>'+L(T('Feature-by-feature view of Flexible Server and HorizonDB.','Perbandingan fitur Flexible Server dan HorizonDB.'))+'</p>')+
card(T('05 · Decision guide','05 · Panduan keputusan'), '<p>'+L(T('Which service fits which workload, plus references.','Layanan mana untuk beban kerja apa, beserta referensi.'))+'</p>')+
'</div>';}});
/* 3 Section */
function section(n, title, sub){ return {t:title, cls:'section', h:function(){return '<div class="num">'+n+'</div><div class="kicker">'+L(T('Section','Bagian'))+' '+n+'</div><h1>'+L(title)+'</h1><p class="lead">'+L(sub)+'</p>';}}; }
S.push(section('01', T('Azure Databases landscape','Lanskap Azure Databases'), T('A single data store rarely fits every access pattern. Most production systems use polyglot persistence.','Satu penyimpanan data jarang cocok untuk semua pola akses. Sebagian besar sistem produksi memakai polyglot persistence.')));
/* 4 Classification */
S.push({t:T('Data-store models on Azure','Model penyimpanan data di Azure'), h:function(){return '<div class="kicker">Azure Databases</div><h2>'+L(T('Data-store models and Azure services','Model penyimpanan data dan layanan Azure'))+'</h2>'+
table([T('Category','Kategori'),T('Primary purpose','Tujuan utama'),T('Typical Azure services','Contoh layanan Azure')],[
[T('Relational (OLTP)','Relasional (OLTP)'),T('Consistent transactional operations','Operasi transaksional yang konsisten'),'Azure SQL Database, Azure Database for PostgreSQL, Azure Database for MySQL, Azure HorizonDB'],
[T('Nonrelational','Non-relasional'),T('Document, key-value, column-family, graph; flexible schema','Dokumen, key-value, column-family, graph; skema fleksibel'),'Azure Cosmos DB APIs, Azure DocumentDB, Azure Managed Redis, Managed Cassandra, HBase'],
[T('Time series','Time series'),T('High-ingest timestamped metrics and events','Metrik dan event berstempel waktu dengan ingest tinggi'),'Azure Data Explorer, Eventhouse in Fabric'],
[T('Object and file','Objek dan file'),T('Large binary or semi-structured files','File biner besar atau semi-terstruktur'),'Azure Blob Storage, Azure Data Lake Storage'],
[T('Search and vector','Pencarian dan vektor'),T('Full-text relevance and ANN similarity','Relevansi full-text dan kemiripan ANN'),'Azure AI Search, Azure Cosmos DB, PostgreSQL + pgvector / DiskANN'],
[T('Analytics (OLAP/MPP)','Analitik (OLAP/MPP)'),T('Large-scale historical aggregation and BI','Agregasi historis skala besar dan BI'),'Microsoft Fabric, Azure Data Explorer, Azure Databricks']
])+
'<p style="margin-top:14px;font-size:15px;color:var(--muted)">'+L(T('Selection flow: identify access patterns → map to models → shortlist services → apply criteria (consistency, latency, scale, governance, cost) → combine models only where patterns clearly diverge.','Alur pemilihan: identifikasi pola akses → petakan ke model → buat daftar pendek layanan → terapkan kriteria (konsistensi, latensi, skala, tata kelola, biaya) → gabungkan model hanya jika pola akses jelas berbeda.'))+'</p>'+
src([['Understand data models',U.dm],['What is Azure HorizonDB?',U.hzov]]);}});
/* 5 Relational options */
