'use strict';
(() => {
  const root = document.getElementById('learning');
  let options, loading = false, failed = false, disposed = false;
  const t = (uk, en) => options.lang === 'uk' ? uk : en;

  function notice() {
    const box = document.createElement('div');
    box.style.cssText = 'padding:20px;line-height:1.5';
    box.setAttribute('role', failed ? 'alert' : 'status');
    box.textContent = failed ? t('Не вдалося відкрити навчальні матеріяли.', 'Could not load the learning material.')
      : t('Відкриваємо завдання…', 'Loading exercises…');
    if (failed) {
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = t('Спробувати знову', 'Retry');
      retry.style.cssText = 'display:block;font:inherit;margin-top:16px;min-height:48px;padding:8px 16px';
      retry.addEventListener('click', start);
      box.append(retry);
    }
    root.replaceChildren(box);
  }

  async function read(path) {
    const response = await fetch(path, { credentials: 'omit', cache: 'no-store' });
    if (!response.ok) throw Error('unavailable');
    return response.json();
  }

  async function start() {
    if (loading || disposed || window.orthoLesson) return;
    loading = true;
    failed = false;
    notice();
    try {
      const [library, topics] = await Promise.all([read('/assets/library.json'), read('topics.json')]);
      if (disposed) return;
      const host = document.createElement('div');
      root.replaceChildren(host);
      window.orthoLesson = window.OrthoLearning.mount(host, {
        ...options, library, topics, image: id => '/studies/' + id + '.webp'
      });
    } catch {
      if (!disposed) {
        failed = true;
        notice();
      }
    } finally {
      loading = false;
    }
  }

  // The native host supplies only display preferences. Never read route parameters or intents.
  window.orthoLessonSettings = ({ lang, theme, dark, font }) => {
    if (disposed) return;
    options = { lang: lang === 'uk' ? 'uk' : 'en', dark: dark === true,
      font: Number.isFinite(font) ? Math.max(85, Math.min(130, font)) : 100 };
    document.documentElement.lang = options.lang;
    document.documentElement.dataset.theme = theme === 'amoled' ? 'amoled' : options.dark ? 'dark' : 'light';
    document.documentElement.style.fontSize = options.font + '%';
    document.documentElement.style.colorScheme = options.dark ? 'dark' : 'light';
    document.body.style.color = options.dark ? '#eef5fa' : '#12283b';
    document.title = t('Навчання', 'Learning') + ' · OrthoTrauma';
    if (window.orthoLesson) window.orthoLesson.update(options);
    else if (loading || failed) notice();
    else start();
    return true;
  };

  window.addEventListener('pagehide', () => {
    disposed = true;
    window.orthoLesson?.destroy();
    window.orthoLesson = null;
  }, { once: true });
})();
