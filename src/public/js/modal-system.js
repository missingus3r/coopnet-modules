/**
 * Sistema de Modales Reutilizable
 * Para mensajes de éxito, error, confirmación, etc.
 */

(function() {
  // Crear el contenedor de modales si no existe
  function createModalContainer() {
    if (document.getElementById('modal-system-container')) {
      return;
    }

    const container = document.createElement('div');
    container.id = 'modal-system-container';
    container.innerHTML = `
      <div id="system-modal" class="system-modal" style="display: none;">
        <div class="system-modal-overlay"></div>
        <div class="system-modal-content">
          <div class="system-modal-icon">
            <i class="material-icons"></i>
          </div>
          <h3 class="system-modal-title"></h3>
          <p class="system-modal-message"></p>
          <div class="system-modal-actions">
            <button class="system-modal-btn system-modal-btn-primary"></button>
            <button class="system-modal-btn system-modal-btn-secondary" style="display: none;"></button>
          </div>
        </div>
      </div>
    `;

    const style = document.createElement('style');
    style.textContent = `
      .system-modal {
        position: fixed;
        z-index: 10000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .system-modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(4px);
      }

      .system-modal-content {
        position: relative;
        background: white;
        border-radius: 16px;
        padding: 2rem;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        text-align: center;
        animation: modalFadeIn 0.3s ease;
      }

      @keyframes modalFadeIn {
        from {
          opacity: 0;
          transform: translateY(-20px) scale(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .system-modal-icon {
        width: 80px;
        height: 80px;
        margin: 0 auto 1rem;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .system-modal-icon i {
        font-size: 3rem;
      }

      .system-modal.success .system-modal-icon {
        background: rgba(16, 185, 129, 0.1);
        color: #10b981;
      }

      .system-modal.error .system-modal-icon {
        background: rgba(239, 68, 68, 0.1);
        color: #ef4444;
      }

      .system-modal.warning .system-modal-icon {
        background: rgba(245, 158, 11, 0.1);
        color: #f59e0b;
      }

      .system-modal.info .system-modal-icon {
        background: rgba(59, 130, 246, 0.1);
        color: #3b82f6;
      }

      .system-modal-title {
        margin: 0 0 0.75rem 0;
        font-size: 1.5rem;
        color: #2d3748;
        font-weight: 600;
      }

      .system-modal-message {
        margin: 0 0 1.5rem 0;
        color: #64748b;
        line-height: 1.6;
      }

      .system-modal-actions {
        display: flex;
        gap: 0.75rem;
        justify-content: center;
        flex-wrap: wrap;
      }

      .system-modal-btn {
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        border: none;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 1rem;
      }

      .system-modal-btn-primary {
        background: linear-gradient(45deg, #6b7280, #4b5563);
        color: white;
      }

      .system-modal-btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(107, 114, 128, 0.4);
      }

      .system-modal-btn-secondary {
        background: white;
        color: #6b7280;
        border: 2px solid #6b7280;
      }

      .system-modal-btn-secondary:hover {
        background: #6b7280;
        color: white;
      }

      /* Dark mode support */
      .dark-mode .system-modal-content {
        background: #2d3748;
      }

      .dark-mode .system-modal-title {
        color: #f7fafc;
      }

      .dark-mode .system-modal-message {
        color: #cbd5e0;
      }
    `;

    document.head.appendChild(style);
    document.body.appendChild(container);
  }

  // Función principal para mostrar modales
  window.showModal = function(options) {
    createModalContainer();

    const modal = document.getElementById('system-modal');
    const icon = modal.querySelector('.material-icons');
    const title = modal.querySelector('.system-modal-title');
    const message = modal.querySelector('.system-modal-message');
    const primaryBtn = modal.querySelector('.system-modal-btn-primary');
    const secondaryBtn = modal.querySelector('.system-modal-btn-secondary');

    // Configurar tipo
    const type = options.type || 'info';
    modal.className = `system-modal ${type}`;

    // Iconos según tipo
    const icons = {
      success: 'check_circle',
      error: 'error',
      warning: 'warning',
      info: 'info',
      confirm: 'help_outline'
    };

    icon.textContent = icons[type] || icons.info;
    title.textContent = options.title || 'Mensaje';
    message.textContent = options.message || '';

    // Configurar botones
    primaryBtn.textContent = options.confirmText || 'Aceptar';
    primaryBtn.onclick = () => {
      hideModal();
      if (options.onConfirm) options.onConfirm();
    };

    if (options.showCancel) {
      secondaryBtn.style.display = 'inline-block';
      secondaryBtn.textContent = options.cancelText || 'Cancelar';
      secondaryBtn.onclick = () => {
        hideModal();
        if (options.onCancel) options.onCancel();
      };
    } else {
      secondaryBtn.style.display = 'none';
    }

    // Cerrar con click en overlay
    const overlay = modal.querySelector('.system-modal-overlay');
    overlay.onclick = () => {
      if (options.closeOnOverlay !== false) {
        hideModal();
        if (options.onCancel) options.onCancel();
      }
    };

    // Mostrar modal
    modal.style.display = 'flex';
  };

  function hideModal() {
    const modal = document.getElementById('system-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  }

  // Shortcuts para tipos comunes
  window.showSuccess = function(message, title) {
    showModal({
      type: 'success',
      title: title || 'Éxito',
      message: message
    });
  };

  window.showError = function(message, title) {
    showModal({
      type: 'error',
      title: title || 'Error',
      message: message
    });
  };

  window.showWarning = function(message, title) {
    showModal({
      type: 'warning',
      title: title || 'Advertencia',
      message: message
    });
  };

  window.showInfo = function(message, title) {
    showModal({
      type: 'info',
      title: title || 'Información',
      message: message
    });
  };

  window.showConfirm = function(message, onConfirm, onCancel) {
    showModal({
      type: 'confirm',
      title: '¿Estás seguro?',
      message: message,
      showCancel: true,
      onConfirm: onConfirm,
      onCancel: onCancel
    });
  };

  // Override alert y confirm
  window._originalAlert = window.alert;
  window._originalConfirm = window.confirm;

  window.alert = function(message) {
    if (typeof message === 'object' && message.message) {
      showError(message.message, message.title);
    } else {
      showInfo(String(message));
    }
  };

  window.confirm = function(message) {
    return new Promise((resolve) => {
      showConfirm(message, () => resolve(true), () => resolve(false));
    });
  };
})();
