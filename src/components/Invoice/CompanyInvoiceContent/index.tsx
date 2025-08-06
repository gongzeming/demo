import React from 'react'
import './style.css'

interface CompanyInvoiceContentProps {
  companyName: string
  setCompanyName: (value: string) => void
  taxId: string
  setTaxId: (value: string) => void
  errors: { [key: string]: string }
  setErrors: (errors: { [key: string]: string }) => void
  invoiceContent: string
  setInvoiceContent: (value: string) => void
  handleCompanyNameBlur: () => void
  handleTaxIdBlur: () => void
  phone: string
  setPhone: (value: string) => void
  email: string
  setEmail: (value: string) => void
  handlePhoneBlur: () => void
}

const CompanyInvoiceContent: React.FC<CompanyInvoiceContentProps> = ({
  companyName,
  setCompanyName,
  taxId,
  setTaxId,
  errors,
  invoiceContent,
  setInvoiceContent,
  handleCompanyNameBlur,
  handleTaxIdBlur,
  phone,
  setPhone,
  email,
  setEmail,
  handlePhoneBlur,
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
            placeholder="请填写"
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
            placeholder="请填写"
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
          <span className="required">*</span> 收票人手机
        </label>
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="请输入11位手机号"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={handlePhoneBlur}
            className={errors.phone ? 'error' : ''}
          />
          {errors.phone && <div className="error-message">{errors.phone}</div>}
        </div>
      </div>
      <div className="form-item">
        <label>收票人邮箱</label>
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="选填，用来接收数字点索和电子发票邮件"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>
      <div className="form-item">
        <label> 发票内容</label>
        <div className="radio-group" style={{ flexGrow: 1 }}>
          <div
            className={`radio-button ${invoiceContent === '商品明细' ? 'active' : ''}`}
            onClick={() => setInvoiceContent('商品明细')}
          >
            商品明细
          </div>
          <div
            className={`radio-button ${invoiceContent === '商品类别' ? 'active' : ''}`}
            onClick={() => setInvoiceContent('商品类别')}
          >
            商品类别
          </div>
        </div>
      </div>
    </>
  )
}

export default CompanyInvoiceContent
