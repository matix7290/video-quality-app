import AdminDialog from '@/components/AdminDialog';
import { translateAdmin } from '@/utils/admin-i18n.cjs';

export default function ConfirmStimulusDeletion({ files, locale, busy, error, onClose, onConfirm }) {
  const t = text => translateAdmin(locale, text);
  return <AdminDialog title={t(files.length === 1 ? 'Usunąć bodziec?' : 'Usunąć zaznaczone bodźce?')} titleId="stimulus-deletion-title" closeLabel={t('Zamknij potwierdzenie')} locale={locale} onClose={onClose} busy={busy} className="admin-confirm-modal">
    <ul style={{ maxHeight: '30vh', overflowY: 'auto' }}>{files.map(file => <li className="admin-confirm-filename" key={file.name}>{file.name}</li>)}</ul>
    <p className="admin-note">{t('Wymienione pliki i powiązane pytania kontrolne zostaną trwale usunięte. Zebrane wyniki zostaną zachowane.')}</p>
    {error && <p className="admin-error" role="alert">{t(error)}</p>}
    <div className="admin-confirm-actions">
      <button type="button" className="admin-secondary" disabled={busy} onClick={onClose} autoFocus>{t('Anuluj')}</button>
      <button type="button" className="admin-danger" disabled={busy} onClick={onConfirm}>{t(busy ? 'Usuwanie…' : 'Usuń')}</button>
    </div>
  </AdminDialog>;
}
