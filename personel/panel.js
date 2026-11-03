/* Kod & Kahve · personel paneli
   Panel içeriği şifreli tutulur; yalnızca doğru kullanıcı adı ve şifreyle açılır. */
'use strict';
(function () {
  const BOX = {
    salt: '/OPPqqrIOYzftvrJDBB8LA==',
    iv: 'nK1zx7xo5w2j8ibg',
    ct: 'KiZsCwP9/0enpCUl+c4L5CX/OkpDjwQRQGU99zJS6j55eV5dDrI+Tdxd+i5RZsrw/d6jhzMzbsLMcS9o+8wRFwL/3pqjIDjBMj/uBkpx8D7XTCPFWdzRi/+5ZAK08N9ckfPy+6Pi21mqjIfQ+6rQNPpjxQBBwfj2nUX2mW1upsjinp66kjeus7dZ7rJLlvSPnvC3uaZbLmNNxl7f8yBAO6cgIuGA1H7DLfahJ815Rft950cO6VnRLEF810+8UmeZzyr6QsLu/uLe3s/J4YSg7P8ef0cCmG9Vsujsab6p/X4XxMUgOMn5Li4cVRwkzM0CLtjdzM3m2ptiZOVKv0HHio0/SRwjW5dZCnjfRX9wSD4MB87gS2MzVjoFhjh9+nmlQzRGao4zyWE1+EgzkORe6Qa+ztNYCYUSWVk95fN9GH0ea/bmv4HaI/gRLGgeklbGGb4LROwhGF4jQfqYzqrLYE3lb6FpdOCl02rVSX7Wp6a7FWB7ETubNy9vvTr8GCMx1dIKrv9++m46894ZjlxMJEfJ4Umw6ry8NuMCdW9qCkry46DXIz/WCJ3/iwareYOL1zTUVdxLn2bHfSSPv+PfoIU4a3eLf1fnYmpyO1V/ohGXzPpmVXO8DbAtV2HHc9ejvTdFt7Co9jpa/Iq0ORfUwHKbyFNsIJofZ0wnffcPCmydC1oQX0B2/J1uclmpwvF86CV6GIgycMeOpQyucpDcgcRzSgn7zDAsSMo4oVxDBcBEbmw09e1Pa7ESA0Pi0vvyaGJA+0sdWi4ZZQnRNM9/oWc746QhJ/ups78H6Z5dPCdq/mpAwlPEMvMmtsqPeYgjpVaFPGtMSAloqpHU1kHJ9aJgiwl0s/QKEbqnHwip9vy5OiWiV2jwkNr/47TBSyp7WjmfAIwedxeyJZhXiXG1Em4P6u0uVqzTmm9rfeaJy7wWOD+8yHXRWbTjblye4IUFdaOOoi3tNmYbh0QMKwTvpv/Ar/fm1+RZzia5EZtYKoCdkQiOEslvvQ+AAzOaLkBgnQQajQ8Z/rYLeHS59rb7mbdodqNedo2MKyLg3g8OuDU/TE5GGwMbCojKdl3BEBXGAhttCI/sgEX/eYqI+GbVtbS/E/878UZ7m0nteQSimo0Olg5hTtcSFW217+ANxZQ3NU+atWXdQLJxjM3vccopIXa+Frv4CJInobDkyqBQHqfALAUkP5skIB7wyQNVhgGR+e6xfXXSOcZOTgurutLSRThFWJV5CSFz0Yv+IPxUYoB5SERi9tUWkNVbC7qDstImOArVbXZ/c/MPrNaZJ2iM1Ml5CbWTAWPw1Zbh2fKe/qo93UwYMYp/cLC74TH6IXEhYVQzKuVeO6wzc6JqMdVbyqkDNw5T9DX6VsrEtD+nJ42iF5BuDdcfLr1uneROTMxSahqkXTlmLMBxwI5lO0bDKNJ+rcMWMXJWn0FQlq+kB/cwCefzNbYLeKwufn5A64xzbBXfkjIcNjEr95Ip4ijYoUtKTcvCNulDzLFZW+oHN6KT8Nc7Q3SH9YNVQ6KWaEs87XtRV3g6XrmJmExzcbiBymcjIOgJm/wXev3r9F4WJ59eyJMQdwEBKU5Az9PYVIyT5y0se0Kn6eu/CztmAOqSk4r/no9bsrFoAfu/zw6hQvefxn01YPLjD9rghLQ4XIMjwXFsnd0xLcylygX+chh5coYlSPac6jIb9d0H2Xot/NKemX68e2GFXZ/4kFcL7lGHi+gAmF0=',
    iterations: 250000
  };

  const f = document.getElementById('giris');
  const msg = document.getElementById('giris-msg');
  const go = document.getElementById('go');
  const enc = new TextEncoder();
  const unb64 = s => Uint8Array.from(atob(s), ch => ch.charCodeAt(0));

  async function open(secret) {
    const base = await crypto.subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: unb64(BOX.salt), iterations: BOX.iterations, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    try {
      const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(BOX.iv) }, key, unb64(BOX.ct));
      return new TextDecoder().decode(pt);
    } catch (e) { return null; }
  }

  f.addEventListener('submit', async e => {
    e.preventDefault();
    const u = document.getElementById('u').value.trim().toLocaleLowerCase('tr');
    const p = document.getElementById('p').value.trim();
    if (!window.crypto || !crypto.subtle) { msg.className = 'msg bad show'; msg.textContent = 'Tarayıcınız desteklemiyor.'; return; }
    go.disabled = true; go.textContent = 'Kontrol ediliyor…';
    const html = await open(u + ':' + p);
    go.disabled = false; go.textContent = 'Giriş';
    if (!html) { msg.className = 'msg bad show'; msg.textContent = 'Kullanıcı adı veya şifre hatalı.'; return; }
    f.remove();
    document.getElementById('panel').innerHTML = html;
  });
})();
