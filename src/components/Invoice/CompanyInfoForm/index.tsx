import React from 'react'
import '../InvoiceTypeModal/style.css'

interface CompanyInfoFormProps {
  companyName: string
  setCompanyName: (value: string) => void
  taxId: string
  setTaxId: (value: string) => void
  errors: { [key: string]: string }
  setErrors: React.Dispatch<React.SetStateAction<{ [key: string]: string }>>
}

const CompanyInfoForm: React.FC<CompanyInfoFormProps> = ({
  companyName,
  setCompanyName,
  taxId,
  setTaxId,
  errors,
  setErrors,
}) => {
  return (
    <>
      <div className="form-item">
        <label>
          <span className="required">*</span> 单位名称
        </label>
        <div className="input-wrapper">
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            onBlur={() => {
              if (!companyName) {
                setErrors((prev) => ({ ...prev, companyName: '请输入单位名称' }))
              } else {
                setErrors((prev) => {
                  const newErrors = { ...prev }
                  delete newErrors.companyName
                  return newErrors
                })
              }
            }}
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
            onBlur={() => {
              if (!taxId) {
                setErrors((prev) => ({ ...prev, taxId: '请输入纳税人识别号' }))
              } else if (!/^[A-Za-z0-9]{15,20}$/.test(taxId)) {
                setErrors((prev) => ({ ...prev, taxId: '请输入正确的纳税人识别号' }))
              } else {
                setErrors((prev) => {
                  const newErrors = { ...prev }
                  delete newErrors.taxId
                  return newErrors
                })
              }
            }}
            className={errors.taxId ? 'error' : ''}
          />
          {errors.taxId && <div className="error-message">{errors.taxId}</div>}
        </div>
      </div>
    </>
  )
}

export default CompanyInfoForm
