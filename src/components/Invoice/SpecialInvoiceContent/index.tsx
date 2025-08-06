import { FC } from 'react'
import './style.css'
import '../InvoiceTypeModal/style.css'

interface SpecialInvoiceContentProps {
  specialInvoiceStep: number
  setSpecialInvoiceStep: (step: number) => void
  companyName: string
  setCompanyName: (value: string) => void
  taxId: string
  setTaxId: (value: string) => void
  address: string
  setAddress: (value: string) => void
  companyPhone: string
  setCompanyPhone: (value: string) => void
  bankName: string
  setBankName: (value: string) => void
  bankAccount: string
  setBankAccount: (value: string) => void
  email: string
  setEmail: (value: string) => void
  personName: string
  setPersonName: (value: string) => void
  phone: string
  setPhone: (value: string) => void
  region: string
  setRegion: (value: string) => void
  errors: { [key: string]: string }
  setErrors: React.Dispatch<React.SetStateAction<{ [key: string]: string }>>
  handleNextStep: () => void
  handleSubmit: () => void
}

const SpecialInvoiceContent: FC<SpecialInvoiceContentProps> = ({
  specialInvoiceStep,
  setSpecialInvoiceStep,
  companyName,
  setCompanyName,
  taxId,
  setTaxId,
  address,
  setAddress,
  companyPhone,
  setCompanyPhone,
  bankName,
  setBankName,
  bankAccount,
  setBankAccount,
  email,
  setEmail,
  personName,
  setPersonName,
  phone,
  setPhone,
  region,
  setRegion,
  errors,
  setErrors,
  handleNextStep,
  handleSubmit,
}) => {
  const validatePhone = (value: string) => {
    if (!value) {
      return '请输入手机号'
    } else if (!/^1\d{10}$/.test(value)) {
      return '请输入正确的11位手机号'
    }
    return ''
  }

  const validateTaxId = (value: string) => {
    if (!value) {
      return '请输入纳税人识别号'
    } else if (!/^[A-Za-z0-9]{15,20}$/.test(value)) {
      return '请输入正确的纳税人识别号'
    }
    return ''
  }

  const validateCompanyPhone = (value: string) => {
    if (!value) {
      return '请输入注册电话'
    } else if (!/^(\d{7,12}|1\d{10})$/.test(value)) {
      return '请输入正确的电话号码'
    }
    return ''
  }

  const validateBankAccount = (value: string) => {
    if (!value) {
      return '请输入银行账户'
    } else if (!/^\d{16,19}$/.test(value)) {
      return '请输入正确的银行账号'
    }
    return ''
  }

  const validateCompanyName = (value: string) => {
    if (!value) {
      return '请输入单位名称'
    }
    return ''
  }

  const validateAddress = (value: string) => {
    if (!value) {
      return '请输入注册地址'
    }
    return ''
  }

  const validateBankName = (value: string) => {
    if (!value) {
      return '请输入开户银行'
    }
    return ''
  }

  const validatePersonName = (value: string) => {
    if (!value) {
      return '请输入收票人姓名'
    }
    return ''
  }

  const validateRegion = (value: string) => {
    if (!value) {
      return '请输入收票人地区'
    }
    return ''
  }

  const handlePhoneBlur = () => {
    const phoneError = validatePhone(phone)
    if (phoneError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, phone: phoneError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.phone
        return newErrors
      })
    }
  }

  const handleTaxIdBlur = () => {
    const taxIdError = validateTaxId(taxId)
    if (taxIdError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, taxId: taxIdError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.taxId
        return newErrors
      })
    }
  }

  const handleCompanyPhoneBlur = () => {
    const companyPhoneError = validateCompanyPhone(companyPhone)
    if (companyPhoneError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, companyPhone: companyPhoneError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.companyPhone
        return newErrors
      })
    }
  }

  const handleBankAccountBlur = () => {
    const bankAccountError = validateBankAccount(bankAccount)
    if (bankAccountError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, bankAccount: bankAccountError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.bankAccount
        return newErrors
      })
    }
  }

  const handleCompanyNameBlur = () => {
    const companyNameError = validateCompanyName(companyName)
    if (companyNameError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, companyName: companyNameError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.companyName
        return newErrors
      })
    }
  }

  const handleAddressBlur = () => {
    const addressError = validateAddress(address)
    if (addressError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, address: addressError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.address
        return newErrors
      })
    }
  }

  const handleBankNameBlur = () => {
    const bankNameError = validateBankName(bankName)
    if (bankNameError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, bankName: bankNameError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.bankName
        return newErrors
      })
    }
  }

  const handlePersonNameBlur = () => {
    const personNameError = validatePersonName(personName)
    if (personNameError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, personName: personNameError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.personName
        return newErrors
      })
    }
  }

  const handleRegionBlur = () => {
    const regionError = validateRegion(region)
    if (regionError) {
      setErrors((prev: { [key: string]: string }) => ({ ...prev, region: regionError }))
    } else {
      setErrors((prev: { [key: string]: string }) => {
        const newErrors = { ...prev }
        delete newErrors.region
        return newErrors
      })
    }
  }

  return (
    <div className="special-invoice-content">
      <div className="step-indicator">
        <div
          className={`step ${specialInvoiceStep === 1 ? 'active' : ''} ${specialInvoiceStep === 2 ? 'completed' : ''}`}
        >
          <span className="step-number">{specialInvoiceStep === 2 ? '' : '1'}</span>
          <span className="step-text">填写或修改公司信息</span>
        </div>
        <div className={`step-line ${specialInvoiceStep === 2 ? 'active' : ''}`}></div>
        <div className={`step ${specialInvoiceStep === 2 ? 'active' : ''}`}>
          <span className="step-number">2</span>
          <span className="step-text">填写收票人信息</span>
        </div>
      </div>

      {specialInvoiceStep === 1 && (
        <div className="step-content">
          <div className="form-item">
            <label>
              <span className="required">*</span> 单位名称
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                onBlur={handleCompanyNameBlur}
                className={errors.companyName ? 'error' : ''}
              />
              {errors.companyName && <div className="error-message">{errors.companyName}</div>}
            </div>
          </div>
          <div className="form-item">
            <label>
              <span className="required">*</span> 纳税人识别号
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={taxId}
                onChange={(e) => setTaxId(e.target.value)}
                onBlur={handleTaxIdBlur}
                className={errors.taxId ? 'error' : ''}
              />
              {errors.taxId && <div className="error-message">{errors.taxId}</div>}
            </div>
          </div>
          <div className="form-item">
            <label>
              <span className="required">*</span> 注册地址
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                onBlur={handleAddressBlur}
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <div className="error-message">{errors.address}</div>}
            </div>
          </div>
          <div className="form-item">
            <label>
              <span className="required">*</span> 注册电话
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={companyPhone}
                onChange={(e) => setCompanyPhone(e.target.value)}
                onBlur={handleCompanyPhoneBlur}
                className={errors.companyPhone ? 'error' : ''}
              />
              {errors.companyPhone && <div className="error-message">{errors.companyPhone}</div>}
            </div>
          </div>
          <div className="form-item">
            <label>
              <span className="required">*</span> 开户银行
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                onBlur={handleBankNameBlur}
                className={errors.bankName ? 'error' : ''}
              />
              {errors.bankName && <div className="error-message">{errors.bankName}</div>}
            </div>
          </div>
          <div className="form-item">
            <label>
              <span className="required">*</span> 银行账户
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
                onBlur={handleBankAccountBlur}
                className={errors.bankAccount ? 'error' : ''}
              />
              {errors.bankAccount && <div className="error-message">{errors.bankAccount}</div>}
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn-primary" onClick={handleNextStep}>
              下一步
            </button>
          </div>
        </div>
      )}
      {specialInvoiceStep === 2 && (
        <div className="step-content">
          <div className="form-item">
            <label>
              <span className="required">*</span> 收票人姓名
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={personName}
                onChange={(e) => setPersonName(e.target.value)}
                onBlur={handlePersonNameBlur}
                className={errors.personName ? 'error' : ''}
              />
              {errors.personName && <div className="error-message">{errors.personName}</div>}
            </div>
          </div>
          <div className="form-item">
            <label>
              <span className="required">*</span> 手机号
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onBlur={handlePhoneBlur}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <div className="error-message">{errors.phone}</div>}
            </div>
          </div>
          <div className="form-item">
            <label>邮箱</label>
            <div className="input-wrapper">
              <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div className="form-item">
            <label>
              <span className="required">*</span> 地区
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                onBlur={handleRegionBlur}
                className={errors.region ? 'error' : ''}
              />
              {errors.region && <div className="error-message">{errors.region}</div>}
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn-default" onClick={() => setSpecialInvoiceStep(1)}>
              上一步
            </button>
            <button className="btn-primary" onClick={handleSubmit}>
              确定
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default SpecialInvoiceContent
