import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { X } from 'lucide-react'
import type { Account } from '../../features/accounts/accountTypes'
import { accountSchema, industries, type AccountFormValues } from '../../lib/validation'

interface AccountFormProps {
  account?: Account
  onClose: () => void
  onSave: (values: AccountFormValues) => void
}

const emptyValues: AccountFormValues = {
  name: '',
  email: '',
  phone: '',
  website: '',
  industry: 'IT Services',
  status: 'Active',
  remark: '',
}

export function AccountForm({ account, onClose, onSave }: AccountFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: account ?? emptyValues,
    mode: 'onBlur',
  })

  const fieldClass = (invalid: boolean) => `form-control${invalid ? ' invalid' : ''}`

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section
        aria-labelledby="account-form-title"
        aria-modal="true"
        className="account-dialog"
        onKeyDown={(event) => {
          if (event.key === 'Escape') onClose()
        }}
        role="dialog"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">{account ? 'UPDATE RECORD' : 'NEW RECORD'}</p>
            <h2 id="account-form-title">{account ? 'Edit account' : 'Add account'}</h2>
            <p className="dialog-description">Keep your account information accurate and up to date.</p>
          </div>
          <button aria-label="Close form" className="icon-button" onClick={onClose} type="button">
            <X size={19} />
          </button>
        </div>

        <form className="account-form" noValidate onSubmit={handleSubmit(onSave)}>
          <div className="form-grid">
            <label className="form-field">
              <span>Account name <b>*</b></span>
              <input autoFocus className={fieldClass(Boolean(errors.name))} placeholder="e.g. Northstar Digital" {...register('name')} />
              {errors.name && <span className="field-error">{errors.name.message}</span>}
            </label>
            <label className="form-field">
              <span>Email address <b>*</b></span>
              <input className={fieldClass(Boolean(errors.email))} placeholder="name@company.com" type="email" {...register('email')} />
              {errors.email && <span className="field-error">{errors.email.message}</span>}
            </label>
            <label className="form-field">
              <span>Phone number <b>*</b></span>
              <input className={fieldClass(Boolean(errors.phone))} placeholder="+1 (202) 555-0123" type="tel" {...register('phone')} />
              {errors.phone && <span className="field-error">{errors.phone.message}</span>}
            </label>
            <label className="form-field">
              <span>Website</span>
              <input className={fieldClass(Boolean(errors.website))} placeholder="www.company.com" {...register('website')} />
              {errors.website && <span className="field-error">{errors.website.message}</span>}
            </label>
            <label className="form-field">
              <span>Industry <b>*</b></span>
              <select className={fieldClass(Boolean(errors.industry))} {...register('industry')}>
                {industries.map((industry) => <option key={industry} value={industry}>{industry}</option>)}
              </select>
              {errors.industry && <span className="field-error">{errors.industry.message}</span>}
            </label>
            <label className="form-field">
              <span>Account status <b>*</b></span>
              <select className={fieldClass(Boolean(errors.status))} {...register('status')}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              {errors.status && <span className="field-error">{errors.status.message}</span>}
            </label>
            <label className="form-field full-width">
              <span>Remark</span>
              <textarea className={fieldClass(Boolean(errors.remark))} placeholder="Add a note about this account..." rows={3} {...register('remark')} />
              {errors.remark && <span className="field-error">{errors.remark.message}</span>}
            </label>
          </div>
          <div className="dialog-actions">
            <button className="button button-secondary" onClick={onClose} type="button">Cancel</button>
            <button className="button button-primary" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Saving...' : account ? 'Save changes' : 'Create account'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
