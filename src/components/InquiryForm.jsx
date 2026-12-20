import { useRef, useState } from 'react'
import { HiChevronRight } from 'react-icons/hi2'

function ChoiceField({ name, label, options, required = false, disabled, error }) {
  const errorId = `inquiry-${name}-error`
  return <fieldset className="form-wide form-choice" disabled={disabled} aria-describedby={error ? errorId : undefined}>
    <legend>{label}{required && ' *'}</legend>
    <div className="form-chips">
      {options.map(([value, text]) => <label className="form-chip" key={value}>
        <input type="radio" name={name} value={value} required={required} aria-invalid={error ? true : undefined} aria-describedby={error ? errorId : undefined} />
        <span>{text}</span>
      </label>)}
    </div>
    {error && <p className="form-field-error" id={errorId}>{error}</p>}
  </fieldset>
}

export default function InquiryForm({ copy, accessKey }) {
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const submissionInProgress = useRef(false)
  const sending = status === 'sending'

  const handleChange = (event) => {
    const name = event.target.name
    setErrors(current => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!accessKey || submissionInProgress.current) return

    const form = event.currentTarget
    for (const name of ['name', 'company', 'email', 'message']) {
      const field = form.elements.namedItem(name)
      field.value = field.value.trim()
    }
    const nextErrors = {}
    const email = form.elements.namedItem('email')
    if (!form.elements.namedItem('name').value) nextErrors.name = copy.validation.name
    if (!email.value) nextErrors.email = copy.validation.email
    else if (!email.validity.valid) nextErrors.email = copy.validation.invalidEmail
    if (!form.elements.namedItem('type').value) nextErrors.type = copy.validation.type
    if (!form.elements.namedItem('message').value) nextErrors.message = copy.validation.message
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      setStatus('idle')
      form.querySelector(`[name="${firstError}"]`)?.focus()
      return
    }

    const formData = new FormData(form)
    if (formData.has('botcheck')) return
    for (const name of ['budget', 'timeline']) {
      if (!formData.has(name)) formData.set(name, '')
    }
    formData.append('access_key', accessKey)
    formData.append('subject', `SkaleDigitals inquiry from ${formData.get('name') || 'website visitor'}`)
    formData.append('from_name', formData.get('name') || 'SkaleDigitals website visitor')
    submissionInProgress.current = true
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error('Submission failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submissionInProgress.current = false
    }
  }

  const errorAttributes = (name) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `inquiry-${name}-error` : undefined,
  })

  return <form className="project-form" id="project-brief" method="post" noValidate onSubmit={handleSubmit} onChange={handleChange}>
    <input type="checkbox" name="botcheck" hidden autoComplete="off" />
    <label className="form-label">
      <span>{copy.name} *</span>
      <input name="name" type="text" required autoComplete="name" maxLength="120" disabled={sending} {...errorAttributes('name')} />
      {errors.name && <span className="form-field-error" id="inquiry-name-error">{errors.name}</span>}
    </label>
    <label className="form-label">
      <span>{copy.email} *</span>
      <input name="email" type="email" required autoComplete="email" maxLength="254" disabled={sending} {...errorAttributes('email')} />
      {errors.email && <span className="form-field-error" id="inquiry-email-error">{errors.email}</span>}
    </label>
    <label className="form-label form-wide"><span>{copy.company}</span><input name="company" autoComplete="organization" maxLength="150" disabled={sending} /></label>
    <ChoiceField name="type" label={copy.type} options={copy.types} required disabled={sending} error={errors.type} />
    <label className="form-label form-wide">
      <span>{copy.details} *</span>
      <textarea name="message" rows="4" required maxLength="5000" placeholder={copy.placeholder} disabled={sending} {...errorAttributes('message')} />
      {errors.message && <span className="form-field-error" id="inquiry-message-error">{errors.message}</span>}
    </label>
    <ChoiceField name="budget" label={copy.budget} options={copy.budgets} disabled={sending} />
    <ChoiceField name="timeline" label={copy.timeline} options={copy.timelines} disabled={sending} />
    <div className="form-wide form-actions">
      <button className="button button-primary form-submit" type="submit" disabled={sending}>
        {sending ? copy.sending : copy.send}<HiChevronRight aria-hidden="true" />
      </button>
      <p className="form-assurance">{copy.assurance}</p>
    </div>
    <p className={`form-status ${status}`} role="status">
      {sending && copy.sending}
      {status === 'success' && copy.success}
      {status === 'error' && <>{copy.error} <a href="mailto:skaledigitalss@gmail.com">skaledigitalss@gmail.com</a>.</>}
    </p>
  </form>
}
