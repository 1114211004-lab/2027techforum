import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './style.css'

// 講者資料
const speakers = [
  { name: '陳怡君', title: 'AI 研究院 院長', bio: '專精生成式 AI 與大型語言模型，發表國際論文逾百篇。' },
  { name: '林宏達', title: '量子科技 首席科學家', bio: '帶領團隊完成 100 量子位元原型機。' },
  { name: '王雅婷', title: '永續創新 執行長', bio: '推動企業淨零路徑，輔導上百家企業 ESG 轉型。' },
  { name: '張志豪', title: '機器人公司 創辦人', bio: '開發人形機器人，應用於智慧製造與照護。' },
  { name: '黃子瑜', title: '6G 通訊 技術長', bio: '深耕邊緣運算與下世代通訊標準制定。' },
  { name: '李philip', title: '創投合夥人', bio: '投資超過 40 家深科技新創，關注早期技術商業化。' },
]

const initials = (n) => n.slice(0, 1)

document.getElementById('speaker-list').innerHTML = speakers.map((s, i) => `
  <div class="col-sm-6 col-lg-4">
    <div class="card h-100 text-center speaker-card">
      <div class="card-body">
        <div class="avatar mx-auto mb-3" style="--h:${i * 50}">${initials(s.name)}</div>
        <h5 class="card-title mb-1">${s.name}</h5>
        <p class="text-info small mb-2">${s.title}</p>
        <p class="card-text small">${s.bio}</p>
      </div>
    </div>
  </div>
`).join('')

// 聯絡表單驗證
const form = document.getElementById('contact-form')
const ok = document.getElementById('form-ok')
form.addEventListener('submit', (e) => {
  e.preventDefault()
  ok.classList.add('d-none')
  if (!form.checkValidity()) {
    form.classList.add('was-validated')
    return
  }
  form.reset()
  form.classList.remove('was-validated')
  ok.classList.remove('d-none')
})