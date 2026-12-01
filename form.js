const SUPABASE_URL = "https://cechfejbrrrvrjiekxep.supabase.co";
  const SUPABASE_KEY = "sb_publishable_WEQwc2LH1fP_D9tbJ4LI3g_E2cit5Ez"; // 공개용 키 (저장만 가능)

  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll); onScroll();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const f = document.getElementById('f'), msg = document.getElementById('msg'), btn = document.getElementById('btn');
  const checked = n => [...f.querySelectorAll(`input[name="${n}"]:checked`)].map(i => i.value);
  const fail = (t, el) => { msg.textContent = t; if (el) el.focus(); };

  f.addEventListener('submit', async (e) => {
    e.preventDefault(); msg.textContent = '';
    if (f.website.value) return;
    const v = k => f[k].value.trim();
    if (!v('company')) return fail('업체명을 적어주세요.', f.company);
    if (!v('name')) return fail('성함과 직책을 적어주세요.', f.name);
    if (!/^[0-9+\-\s()]{8,20}$/.test(v('phone'))) return fail('연락처를 확인해주세요.', f.phone);
    if (!v('blog_url')) return fail('진단받을 블로그 주소를 적어주세요.', f.blog_url);
    const industry = (f.querySelector('input[name="industry"]:checked') || {}).value;
    if (!industry) return fail('업종을 선택해주세요.');
    const concerns = checked('concerns');
    if (!concerns.length) return fail('고민되는 점을 하나 이상 골라주세요.');
    if (!document.getElementById('privacy').checked) return fail('개인정보 수집 및 이용에 동의해주세요.');

    const q = new URLSearchParams(location.search);
    const page = f.dataset.page || 'home';
    const payload = {
      company: v('company'), name: v('name'), phone: v('phone'),
      email: v('email') || null, blog_url: v('blog_url'), industry, concerns,
      source: checked('source'), message: v('message') || null,
      privacy_agree: true,
      utm_source: q.get('utm_source') || q.get('from') || ('page:' + page),
      referrer: document.referrer || null
    };
    btn.disabled = true; btn.textContent = '보내는 중…';
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/blog_diagnosis_requests`, {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(await res.text());
      f.style.display = 'none';
      document.getElementById('done').style.display = 'block';
    } catch (err) {
      console.error(err);
      fail('전송이 잠시 안 되고 있어요. 오픈채팅으로 남겨주시면 바로 확인할게요.');
    } finally {
      btn.disabled = false; btn.textContent = '무료 진단 신청하기 →';
    }
  });

  // ===== 업종 탭 =====
  const openTab = (id) => {
    document.querySelectorAll('.itab').forEach(b => { const on = b.dataset.tab === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    document.querySelectorAll('.ipanel').forEach(p => p.classList.toggle('on', p.id === id));
  };
  document.querySelectorAll('.itab').forEach(b => b.addEventListener('click', () => openTab(b.dataset.tab)));
  document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault(); openTab(a.dataset.open);
    document.getElementById('industry').scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', '#' + a.dataset.open);
  }));
  const h = location.hash.replace('#', '');
  if (h === 'clinic' || h === 'academy') { openTab(h); setTimeout(() => document.getElementById('industry').scrollIntoView(), 50); }

  // ===== 업종별 진단 신청 버튼 → 폼으로 이동 + 업종 자동 선택 =====
  document.querySelectorAll('.go-apply').forEach(b => b.addEventListener('click', () => {
    const r = f.querySelector('input[name="industry"][value="' + b.dataset.industry + '"]');
    if (r) r.checked = true;
    f.dataset.page = b.dataset.page;
    document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
  }));
