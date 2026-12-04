'use client';

import { useEffect } from 'react';

/**
 * Globally disables the browser context menu (right-click), image drag-save,
 * and common DevTools/view-source keyboard shortcuts without blocking normal tool inputs.
 */
export function ContextMenuGuard() {
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isF12 = e.key === 'F12';
      const isInspectCombo =
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (key === 'i' || key === 'j' || key === 'c');
      const isMacInspectCombo =
        e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u');
      const isViewSource = (e.ctrlKey || e.metaKey) && !e.shiftKey && key === 'u';

      if (isF12 || isInspectCombo || isMacInspectCombo || isViewSource) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, { capture: true });
    document.addEventListener('dragstart', handleDragStart, { capture: true });
    document.addEventListener('keydown', handleKeyDown, { capture: true });

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, { capture: true });
      document.removeEventListener('dragstart', handleDragStart, { capture: true });
      document.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, []);

  return null;
}
