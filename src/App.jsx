import { useState, useEffect } from 'react'
import { CONFIG } from './config'

function App() {
  const [clientName, setClientName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState({})
  
  // Settings Config states
  const [showSettings, setShowSettings] = useState(false)
  const [whatsappNumber, setWhatsappNumber] = useState('')
  const [tempNumber, setTempNumber] = useState('')
  const [settingsError, setSettingsError] = useState('')

  // Load WhatsApp number from local storage or fallback to config
  useEffect(() => {
    const savedNumber = localStorage.getItem('whatsapp_lead_number')
    if (savedNumber) {
      setWhatsappNumber(savedNumber)
      setTempNumber(savedNumber)
    } else {
      setWhatsappNumber(CONFIG.DEFAULT_WHATSAPP_NUMBER)
      setTempNumber(CONFIG.DEFAULT_WHATSAPP_NUMBER)
    }
  }, [])

  // Input cleaners and validation
  const validateForm = () => {
    const newErrors = {}
    if (!clientName.trim()) {
      newErrors.clientName = 'Client Name is required'
    } else if (clientName.trim().length < 2) {
      newErrors.clientName = 'Name must be at least 2 characters'
    }

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone Number is required'
    } else if (!/^\d+$/.test(phoneNumber.trim())) {
      newErrors.phoneNumber = 'Only numbers are allowed'
    } else if (phoneNumber.trim().length < 5) {
      newErrors.phoneNumber = 'Please enter a valid phone number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate luxury loading transition before redirect
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)

      // Format WhatsApp message
      const template = CONFIG.DEFAULT_MESSAGE_TEMPLATE
      const message = template
        .replace('{name}', clientName.trim())
        .replace('{phone}', phoneNumber.trim())
      
      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

      // Redirect user to WhatsApp
      window.open(whatsappUrl, '_blank')

      // Reset form and success state after a delay
      setTimeout(() => {
        setClientName('')
        setPhoneNumber('')
        setIsSuccess(false)
      }, 2500)
    }, 1500)
  }

  // Handle saving configurations
  const handleSaveSettings = (e) => {
    e.preventDefault()
    const cleanNum = tempNumber.replace(/\D/g, '') // strip any non-digit values if pasted
    
    if (!cleanNum) {
      setSettingsError('Phone number is required')
      return
    }
    if (cleanNum.length < 7) {
      setSettingsError('Please enter a valid country code + number')
      return
    }

    localStorage.setItem('whatsapp_lead_number', cleanNum)
    setWhatsappNumber(cleanNum)
    setSettingsError('')
    setShowSettings(false)
  }

  const handleResetSettings = () => {
    localStorage.removeItem('whatsapp_lead_number')
    setWhatsappNumber(CONFIG.DEFAULT_WHATSAPP_NUMBER)
    setTempNumber(CONFIG.DEFAULT_WHATSAPP_NUMBER)
    setSettingsError('')
    setShowSettings(false)
  }

  return (
    <div className="app-container">
      {/* Decorative ambient background orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <div className="form-card">
        {/* Gear icon triggers configuration panel */}
        <button 
          className="settings-trigger" 
          onClick={() => {
            setTempNumber(whatsappNumber)
            setShowSettings(true)
          }}
          title="Configure WhatsApp settings"
          aria-label="Open settings"
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>

        {/* Brand Header */}
        <div className="form-header">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.454L0 24zm6.59-4.846c1.62.962 3.21 1.454 4.83 1.455 5.237 0 9.502-4.249 9.505-9.483.002-2.536-.985-4.92-2.778-6.716s-4.183-2.783-6.723-2.784c-5.242 0-9.505 4.25-9.508 9.485-.001 1.748.459 3.453 1.336 4.966l-.993 3.627 3.731-.975zm11.233-6.223c-.267-.134-1.58-.78-1.822-.867-.243-.088-.419-.133-.596.133-.176.265-.683.864-.837 1.04-.155.178-.309.2-.576.067-.267-.134-1.13-.416-2.153-1.331-.796-.71-1.333-1.587-1.49-1.854-.155-.267-.017-.412.117-.545.12-.12.267-.312.4-.468.133-.156.177-.267.266-.445.089-.178.045-.334-.022-.468-.067-.134-.596-1.436-.817-1.97-.216-.52-.453-.45-.619-.457-.16-.007-.343-.008-.528-.008-.186 0-.488.07-.744.348-.256.278-.977.955-.977 2.33 0 1.374 1.002 2.7 1.14 2.884.14.185 1.973 3.011 4.779 4.22.668.288 1.19.46 1.597.59.67.214 1.28.184 1.762.112.537-.08 1.58-.647 1.802-1.27.222-.624.222-1.157.155-1.27-.067-.111-.244-.2-.511-.334z"/>
            </svg>
          </div>
          <h1>WhatsApp Click-to-Chat</h1>
          <p>Instantly send new client details directly to WhatsApp</p>
        </div>

        {/* Lead Capture Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Client Name Input */}
          <div className="input-group">
            <input
              id="clientName"
              type="text"
              className={`input-field ${errors.clientName ? 'has-error' : ''}`}
              placeholder=" "
              value={clientName}
              onChange={(e) => {
                setClientName(e.target.value)
                if (errors.clientName) {
                  setErrors(prev => ({ ...prev, clientName: null }))
                }
              }}
              required
            />
            <label htmlFor="clientName" className="input-label">Client Name</label>
            {errors.clientName && (
              <span className="error-text">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                {errors.clientName}
              </span>
            )}
          </div>

          {/* Phone Number Input */}
          <div className="input-group">
            <input
              id="phoneNumber"
              type="tel"
              pattern="[0-9]*"
              inputMode="numeric"
              className={`input-field ${errors.phoneNumber ? 'has-error' : ''}`}
              placeholder=" "
              value={phoneNumber}
              onChange={(e) => {
                // Allow only numeric digits
                const cleanVal = e.target.value.replace(/\D/g, '')
                setPhoneNumber(cleanVal)
                if (errors.phoneNumber) {
                  setErrors(prev => ({ ...prev, phoneNumber: null }))
                }
              }}
              required
            />
            <label htmlFor="phoneNumber" className="input-label">Phone Number</label>
            {errors.phoneNumber && (
              <span className="error-text">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                {errors.phoneNumber}
              </span>
            )}
          </div>

          {/* Submit Action */}
          <button 
            type="submit" 
            className="submit-btn"
            disabled={isSubmitting || isSuccess}
          >
            {isSubmitting ? (
              <>
                <div className="spinner"></div>
                Redirecting to WhatsApp...
              </>
            ) : (
              <>
                <span>Submit Details</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </>
            )}
          </button>
        </form>

        {/* Footer Credit & Configuration Info */}
        <div className="footer-note">
          Targeting: <strong>+{whatsappNumber}</strong> · 
          <a href="#" onClick={(e) => { e.preventDefault(); setShowSettings(true); }}> Edit</a>
        </div>

        {/* Success Overlay Screen */}
        {isSuccess && (
          <div className="success-overlay">
            <div className="success-icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>Success!</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', textAlign: 'center', maxWidth: '80%', lineHeight: '1.5' }}>
              Form filled successfully. Opening WhatsApp chat now...
            </p>
          </div>
        )}

        {/* Configuration Drawer */}
        <div className={`settings-drawer ${showSettings ? 'open' : ''}`}>
          <div className="settings-header">
            <h3>WhatsApp Settings</h3>
            <button className="close-btn" onClick={() => { setShowSettings(false); setSettingsError(''); }} aria-label="Close settings">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>

          <div className="settings-body">
            <div className="settings-info">
              Enter the target phone number in full international format (without spaces, + signs, or leading zeros).
              <br/><br/>
              <strong>Example:</strong> 919876543210 (91 is the country code).
            </div>

            <form onSubmit={handleSaveSettings}>
              <div className="input-group">
                <input
                  id="targetPhone"
                  type="text"
                  className={`input-field ${settingsError ? 'has-error' : ''}`}
                  placeholder=" "
                  value={tempNumber}
                  onChange={(e) => {
                    setTempNumber(e.target.value)
                    if (settingsError) setSettingsError('')
                  }}
                  required
                />
                <label htmlFor="targetPhone" className="input-label">Target WhatsApp Number</label>
                {settingsError && (
                  <span className="error-text">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    {settingsError}
                  </span>
                )}
              </div>
            </form>
          </div>

          <div className="settings-footer">
            <button className="btn-secondary" onClick={handleResetSettings}>
              Revert Default
            </button>
            <button className="btn-primary" onClick={handleSaveSettings}>
              Save Number
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
