window.APP_CONFIG = {
  SOCKET_URL: 'https://x-socket.boltnew.store',
  SOCKET_SECRET: '1aabac6d068eef6a7bad3fdf50a05cc8',
  /*
   * Surge + Cloudflare Worker webhook: để trống (Yes/No qua socket).
   * Yes/No: Cloudflare Worker (setup-mot-lan.ps1).
   */
  FLOW_BRIDGE_URL: 'https://tele-flow-bridge.phongduytran1449.workers.dev',
  /** Gán lúc deploy = site_key (vd. user.github.io/ten-repo). Đơn Worker tách theo web. */
  SITE_KEY: '',
  DEFAULT_USER: {
    username: 'admin',
    password_md5: '813fabcb7fa4772ef549d9bbfe976e77'
  },
  get SITE_ID() {
    try {
      if (window && window.location && window.location.hostname) {
        return String(window.location.hostname || '').toLowerCase().trim() || 'localhost';
      }
      return 'localhost';
    } catch (e) { return 'localhost'; }
  },
  isSameSite: function (otherHostOrUrl) {
    try {
      var here = (this.SITE_ID || '').toLowerCase().trim();
      var other = String(otherHostOrUrl || '').toLowerCase().trim();
      if (!other) return true;
      if (other === here) return true;
      if (/^https?:\/\//i.test(other)) {
        try { other = new URL(other).hostname.toLowerCase().trim(); } catch (e) {}
      }
      return other === here;
    } catch (e) { return false; }
  }
};
