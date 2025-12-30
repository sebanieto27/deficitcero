import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ShareButton.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const ShareButton = () => {
  const [showModal, setShowModal] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [shareSlug, setShareSlug] = useState<string | null>(null);
  const [shareEnabled, setShareEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchShareInfo();
  }, []);

  const fetchShareInfo = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch(`${API_URL}/api/share/info`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      // Usar la URL del frontend en lugar de la del backend
      const frontendUrl = window.location.origin;
      if (data.shareSlug) {
        setShareUrl(`${frontendUrl}/share/${data.shareSlug}`);
        setShareSlug(data.shareSlug);
      }
      setShareEnabled(data.shareEnabled);
    } catch (error) {
      console.error('Error al obtener info de compartir:', error);
    }
  };

  const generateShareLink = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch(`${API_URL}/api/share/generate`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      // Usar la URL del frontend
      const frontendUrl = window.location.origin;
      setShareUrl(`${frontendUrl}/share/${data.shareSlug}`);
      setShareSlug(data.shareSlug);
      setShareEnabled(true);
    } catch (error) {
      console.error('Error al generar link:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleShare = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('auth_token');
      const newState = !shareEnabled;
      await fetch(`${API_URL}/api/share/toggle`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ enabled: newState })
      });
      setShareEnabled(newState);
      
      // Si se activa y no hay URL, generarla automáticamente
      if (newState && !shareUrl) {
        await generateShareLink();
      }
    } catch (error) {
      console.error('Error al cambiar estado:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <button className="share-trigger-btn" onClick={() => setShowModal(true)}>
        🔗 Compartir
      </button>

      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
            />
            <motion.div
              className="share-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              <div className="share-modal-header">
                <h3>Compartir Vista</h3>
                <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
              </div>

              <div className="share-modal-body">
                <p className="shareamigable -description">
                  Genera un enlace para que otros puedan ver tu balance fiscal en tiempo real (solo lectura).
                </p>

                <div className="share-toggle">
                  <label className="toggle-label">
                    <input
                      type="checkbox"
                      checked={shareEnabled}
                      onChange={toggleShare}
                      disabled={loading}
                    />
                    <span className="toggle-slider"></span>
                    <span className="toggle-text">
                      {shareEnabled ? 'Compartir activado' : 'Compartir desactivado'}
                    </span>
                  </label>
                </div>

                {shareEnabled && shareUrl && (
                  <div className="share-link-container">
                    <label className="share-label">Tu enlace para compartir</label>
                    <div className="share-link-box">
                      <input
                        type="text"
                        value={shareUrl}
                        readOnly
                        className="share-link-input"
                        onClick={(e) => e.currentTarget.select()}
                      />
                    </div>
                    <button
                      className={`copy-url-btn ${copied ? 'copied' : ''}`}
                      onClick={copyToClipboard}
                    >
                      {copied ? '✓ Copiado' : 'Copiar URL'}
                    </button>
                    <p className="share-hint">
                      Cualquier persona con este enlace podrá ver tu balance del mes actual.
                    </p>
                  </div>
                )}

                {shareEnabled && !shareUrl && (
                  <button
                    className="generate-btn"
                    onClick={generateShareLink}
                    disabled={loading}
                  >
                    {loading ? 'Generando enlace...' : 'Generar enlace para compartir'}
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
