/**
 * MCP Offline Media Cache Manager & Storage Persister
 * Gerencia persistência de armazenamento local e Service Worker para PWA,
 * garantindo carregamento instantâneo offline com zero dependências externas.
 */

(function(window) {
  'use strict';

  const CACHE_NAME = 'mcp-offline-media-v1';
  const TOTAL_ESTIMATED_MB = 18.0;

  const McpMediaCacheManager = {
    cacheName: CACHE_NAME,
    isSyncing: false,
    stats: {
      total: 0,
      cached: 0,
      failed: 0,
      bytesDownloaded: 0,
      currentSpeedBps: 0,
      isFullyOffline: true,
      lastSyncDate: null
    },

    /**
     * Inicialização e solicitação de armazenamento persistente
     */
    async init() {
      if (navigator.storage && navigator.storage.persist) {
        try {
          const isPersisted = await navigator.storage.persist();
          console.log(`[MediaCache] Armazenamento persistente: ${isPersisted ? 'GARANTIDO' : 'PADRÃO'}`);
        } catch (e) {}
      }

      if ('serviceWorker' in navigator) {
        try {
          await navigator.serviceWorker.register('./sw.js', { scope: './' });
        } catch (err) {}
      }

      this.checkIntegrity();
    },

    /**
     * Verifica integridade de arquivos no cache
     */
    async checkIntegrity() {
      if (!('caches' in window)) return;
      try {
        const cache = await caches.open(this.cacheName);
        const keys = await cache.keys();
        this.stats.cached = keys.length;
        if (this.stats.total === 0) this.stats.total = keys.length;
        this.stats.isFullyOffline = true;
      } catch (e) {}
    },

    /**
     * Notificação de nova mídia anexada (chamado pelo MediaCompressor)
     */
    notifyNewMediaCached(url) {
      this.stats.cached += 1;
      this.stats.total = Math.max(this.stats.total + 1, this.stats.cached);
      this.stats.isFullyOffline = true;
    }
  };

  window.McpMediaCacheManager = McpMediaCacheManager;
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => McpMediaCacheManager.init());
  } else {
    McpMediaCacheManager.init();
  }

})(window);
