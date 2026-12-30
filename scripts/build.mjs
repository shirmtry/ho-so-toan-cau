import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import path from 'node:path';
process.chdir(path.resolve(import.meta.dirname,'..'));
const data=JSON.parse(readFileSync('data/cases.json'));
const {records}=data;
const names={13:'Joseph James DeAngelo',25:'Pedro Alonso López',26:'Daniel Camargo Barbosa',52:'Josef Fritzl',62:'Lê Văn Luyện',63:'Nguyễn Hải Dương',66:'Trương Văn Cam',67:'Dương Văn Khánh',84:'Adrian Lim',86:'Nur Maznah binti Ismail',97:'John Justin Bunting'};
const imageTitles={35:'Ảnh ghép Fred West và Rose West',51:'Tư liệu in có hình Jack Unterweger',52:'Ảnh ngôi nhà liên quan đến vụ án ở Amstetten',80:'Ảnh tượng Charles Sobhraj',83:'Tư liệu về Somkid Pumpuang tại nhà ga',84:'Ảnh căn hộ liên quan đến vụ án Toa Payoh',94:'Ảnh hai chị em Raya và Sakina',107:'Tranh minh họa vụ chìm tàu Titanic',129:'Sơ đồ về sự cố vỡ đập Bản Kiều',138:'Bản đồ khu vực Guadalajara'};
const ids=new Set();const videos=new Set();const files=['index.html','app.js','styles.css','assets/favicon.svg','README.md','LICENSE','DATA_SOURCES.md','package.json','.nojekyll','.gitignore','robots.txt','sitemap.xml','START.ps1','data/cases.json','data/site.json','scripts/build.mjs','scripts/serve.mjs','data/catalog.json','catalog.js'];
Object.assign(imageTitles,{35:'Fred West và Rose West',51:'Ấn phẩm có liên quan tới Jack Unterweger',52:'Phóng viên bên ngoài ngôi nhà ở Amstetten',62:'Lê Văn Luyện trong trại giam',63:'Nguyễn Hải Dương khi được áp giải',67:'Dương Văn Khánh trong tư liệu báo chí',84:'Cụm nhà ở Toa Payoh'});
for(const r of records){const n=Number(r.id.slice(3));if(ids.has(r.id))throw Error(r.id);ids.add(r.id);if(r.kind==='crime'){r.person??={};r.person.name=names[n]||r.person.name||r.title;if(n===25){r.year=1978;r.person.birth='1948-00-00';r.person.birthPrecision=9;}if(n===52){r.person.birth='1935-04-09';r.person.birthPrecision=11;}}
 if(r.image){r.imageKind=imageTitles[n]||(r.kind==='crime'?'Ảnh nhân vật':'Ảnh tư liệu sự kiện');r.isPortrait=r.kind==='crime'&&![51,52,80,84].includes(n);files.push(r.image);}
 if(r.snapshot)files.push(r.snapshot);
 for(const v of r.videos){videos.add(v.id);if(v.preview)files.push(v.preview);}
}
const stats=data.statistics={records:records.length,crime:records.filter(r=>r.kind==='crime').length,unsolved:records.filter(r=>r.kind==='unsolved').length,accidents:records.filter(r=>r.kind==='accident').length,countryAndWaterAreas:new Set(records.map(r=>r.country)).size,countries:new Set(records.filter(r=>r.region!=='Ngoài khơi').map(r=>r.country)).size,images:records.filter(r=>r.image).length,portraits:records.filter(r=>r.isPortrait).length,snapshots:records.filter(r=>r.snapshot).length,videoLinks:videos.size,recordsWithVideos:records.filter(r=>r.videos.length).length};
writeFileSync('data/cases.json',JSON.stringify(data,null,2));
const lines=['# Nguồn tư liệu','','Dữ liệu được tổng hợp từ các bài Wikipedia, Wikidata và trang video của đơn vị đăng tải. Trích đoạn và bản chụp được rút gọn, thay đổi bố cục và ghi công theo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Xem danh sách người đóng góp trong lịch sử từng bài. Ảnh có điều kiện sử dụng riêng trên trang tệp gốc. Giấy phép MIT chỉ áp dụng cho mã giao diện. Video được dẫn tới nơi đăng, có kiểm tra siêu dữ liệu và tên kênh.',''];
for(const r of records){lines.push('## '+r.id.toUpperCase()+' · '+r.title,'',...r.sources.map(s=>'- ['+s.label+']('+s.url+')'));if(r.imageAttribution){let a=r.imageAttribution;lines.push('- ['+r.imageKind+']('+a.url+') · '+a.author+' · '+a.license);}if(r.snapshot)lines.push('- [Bản chụp trích đoạn]('+r.snapshot+') · '+r.snapshotAt);for(const v of r.videos)lines.push('- ['+v.title+']('+v.url+') · '+v.channel);lines.push('');}
writeFileSync('DATA_SOURCES.md',lines.join('\n'));
if(existsSync('.private'))writeFileSync('.private/manifest.json',JSON.stringify([...new Set(files)],null,2));console.log(stats);
