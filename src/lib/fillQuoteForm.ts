function setNativeValue(
    el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
    value: string,
  ) {
    const proto = Object.getPrototypeOf(el);
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  
  export function fillQuoteForm(summary: string) {
    const root = document.getElementById('quote');
    if (!root) return;
  
    // 1) 희망 케어 서비스 자동 선택
    const typeLine = summary
      .split('\n')
      .find((line) => line.includes('접수 구분(자동 선택)'));
    const typeLabel = typeLine
      ? typeLine.split(':').slice(1).join(':').trim()
      : '';
    const selects = Array.from(root.querySelectorAll('select'));
    const serviceSelect = selects.find((select) =>
      Array.from(select.options).some((option) =>
        (option.textContent ?? '').includes('[BANFF PET]'),
      ),
    );
    if (serviceSelect && typeLabel) {
      const target = Array.from(serviceSelect.options).find(
        (option) => (option.textContent ?? '').trim() === typeLabel,
      );
      if (target) setNativeValue(serviceSelect, target.value);
    }
  
    // 2) 상세 내용에 요약 넣기
    const body = summary
      .split('\n')
      .filter((line) => !line.includes('접수 구분(자동 선택)'))
      .join('\n');
    const textarea = root.querySelector('textarea');
    if (textarea) setNativeValue(textarea, body);
  
    // 3) 폼으로 이동
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    textarea?.focus({ preventScroll: true });
  }
  