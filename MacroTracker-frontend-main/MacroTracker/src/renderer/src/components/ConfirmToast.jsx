import PropTypes from 'prop-types'

function ConfirmToast({
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel'
}) {
  return (
    <div>
      <p>{message}</p>
      <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
        <button
          onClick={() => {
            onConfirm()
          }}
          style={{
            background: '#2563eb',
            color: '#fff',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '4px'
          }}
        >
          {confirmText}
        </button>
        <button
          onClick={onCancel}
          style={{
            background: '#ddd',
            color: '#000',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '4px'
          }}
        >
          {cancelText}
        </button>
      </div>
    </div>
  )
}

ConfirmToast.propTypes = {
  message: PropTypes.string.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string
}

export default ConfirmToast
