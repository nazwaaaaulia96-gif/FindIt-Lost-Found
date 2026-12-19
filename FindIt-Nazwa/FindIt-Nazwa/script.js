const KEY='finditReports';
const icons={Elektronik:'🎧',Aksesori:'🎀',Dokumen:'📄','Alat Tulis':'✏️',Lainnya:'📦'};
function read(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(a){localStorage.setItem(KEY,JSON.stringify(a))}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function allData(cb){let local=read();$.getJSON('./barang.json').done(d=>{let ids=new Set(local.map(x=>x.id));cb([...local,...d.filter(x=>!ids.has(x.id))],true)}).fail(()=>cb(local,false))}
function card(x){let badge=x.type==='Hilang'?'badge-lost':'badge-found';return `<article class="item-card"><div class="item-visual"><span>${x.emoji||icons[x.category]||'📦'}</span><span class="item-badge ${badge}">${esc(x.type)}</span></div><div class="item-info"><span class="item-category">${esc(x.category)}</span><h3>${esc(x.itemName)}</h3><p>⌖ ${esc(x.location)}</p><p>▦ ${esc(x.date)}</p><div class="card-actions"><a href="detail.html?id=${encodeURIComponent(x.id)}">Lihat detail →</a>${x.id.startsWith('report-')?`<button class="delete-btn" data-delete="${esc(x.id)}">Hapus</button>`:''}</div></div></article>`}
function render(sel,list){let el=$(sel);if(!el.length)return;el.html(list.length?list.map(card).join(''):'<div class="empty-state">Belum ada laporan. Yuk, buat laporan baru! ♡</div>')}
function refresh(a){$('#total-lost').text(a.filter(x=>x.type==='Hilang').length);$('#total-found').text(a.filter(x=>x.type==='Ditemukan').length);$('#total-all').text(a.length)}
function load(){allData((a,ok)=>{render('#latest-items',a.slice(0,4));if($('#ajax-status').length)$('#ajax-status').text(ok?'Data laporan berhasil dimuat.':'Data contoh gagal dimuat; laporan lokal tetap tersedia.');if($('#items-list').length){let t=document.body.dataset.pageType||'Hilang';let f=a.filter(x=>x.type===t);render('#items-list',f);$('#list-status').text(f.length+' laporan ditampilkan.')}refresh(a)})}
function message(t,ok){$('#form-message').text(t).css({display:'block',padding:'12px',background:ok?'#e8f6ed':'#fff0f0',color:ok?'#39794d':'#b34d5d',borderRadius:'10px'})}
$(function(){
 load();
 $('.menu-toggle').on('click',()=>$('.nav-links').toggleClass('open'));
 $('#description').on('input',function(){$('#char-count').text(this.value.length+'/300 karakter')});
 $('#report-form').on('submit',function(e){e.preventDefault();let x={id:'report-'+Date.now(),reporter:$('#reporter').val().trim(),email:$('#email').val().trim(),phone:$('#phone').val().trim(),type:$('#type').val(),itemName:$('#item-name').val().trim(),category:$('#category').val(),date:$('#date').val(),location:$('#location').val().trim(),description:$('#description').val().trim(),emoji:icons[$('#category').val()]||'📦'};
 if(Object.values(x).some(v=>!String(v).trim()))return message('Semua kolom wajib diisi.',false);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email))return message('Format email belum benar.',false);
 if(!/^08[0-9]{8,11}$/.test(x.phone))return message('Nomor WhatsApp harus diawali 08 dan terdiri dari 10–13 angka.',false);
 let a=read();a.unshift(x);save(a);message('Laporan berhasil disimpan! Kembali ke Beranda...',true);this.reset();setTimeout(()=>location.href='index.html',600);
 });
 $('#home-search').on('input',function(){let q=this.value.toLowerCase();allData(a=>render('#latest-items',a.filter(x=>(x.itemName+' '+x.category+' '+x.location).toLowerCase().includes(q)).slice(0,8)))});
 $('#search-button').on('click',()=>{$('#home-search').trigger('input');$('#daftar')[0]?.scrollIntoView({behavior:'smooth'})});
 $('#list-search,#category-filter').on('input change',function(){let q=($('#list-search').val()||'').toLowerCase(),c=$('#category-filter').val()||'',t=document.body.dataset.pageType||'Hilang';allData(a=>{let f=a.filter(x=>x.type===t&&(x.itemName+' '+x.location+' '+x.category).toLowerCase().includes(q)&&(!c||x.category===c));render('#items-list',f);$('#list-status').text(f.length+' laporan ditemukan.')})});
 $(document).on('click','[data-delete]',function(){if(!confirm('Hapus laporan ini?'))return;save(read().filter(x=>x.id!==$(this).data('delete')));load()});
 if($('#detail-content').length){let id=new URLSearchParams(location.search).get('id');allData(a=>{let x=a.find(y=>y.id===id);if(!x)return $('#detail-content').html('Laporan tidak ditemukan.');$('#detail-content').html(`<div class="detail-emoji">${x.emoji||'📦'}</div><div class="detail-info"><span class="item-badge">${esc(x.type)}</span><h2>${esc(x.itemName)}</h2><p>${esc(x.description)}</p><dl><dt>Kategori</dt><dd>${esc(x.category)}</dd><dt>Tanggal</dt><dd>${esc(x.date)}</dd><dt>Lokasi</dt><dd>${esc(x.location)}</dd><dt>Pelapor</dt><dd>${esc(x.reporter)}</dd><dt>Kontak</dt><dd>${esc(x.phone)}</dd></dl><a class="btn" href="mailto:${encodeURIComponent(x.email)}">Hubungi pelapor ♡</a></div>`)})}
});