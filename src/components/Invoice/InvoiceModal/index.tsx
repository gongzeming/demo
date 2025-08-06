import { useState } from 'react'
import './style.css'
import rightArrow from '../../../assets/icons/_union.png'
import InvoiceNoticeModal from '../InvoiceNoticeModal'
import InvoiceTypeModal from '../InvoiceTypeModal'
import Modal from '../Modal'
import SpecialInvoiceContent from '../SpecialInvoiceContent'
import '../InvoiceTypeModal/style.css' // 引入 InvoiceTypeModal 的样式

const InvoiceModal = () => {
  const [showTypeModal, setShowTypeModal] = useState(false)
  const [showNoticeModal, setShowNoticeModal] = useState(false)
  const [invoiceType, setInvoiceType] = useState('纸质普票')
  const [invoiceTitle, setInvoiceTitle] = useState('个人')
  const [modalType, setModalType] = useState<number | null>(null)
  const [specialInvoiceStep, setSpecialInvoiceStep] = useState(1)

  // 专用发票表单状态
  const [companyName, setCompanyName] = useState('')
  const [taxId, setTaxId] = useState('')
  const [address, setAddress] = useState('')
  const [companyPhone, setCompanyPhone] = useState('')
  const [bankName, setBankName] = useState('')
  const [bankAccount, setBankAccount] = useState('')
  const [email, setEmail] = useState('')
  const [personName, setPersonName] = useState('')
  const [phone, setPhone] = useState('')
  const [region, setRegion] = useState('')
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [historyTitles] = useState([
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
    { id: 4, name: '赵六' },
    { id: 5, name: '钱七' },
    { id: 6, name: '孙八' },
  ])
  const [invoiceContent, setInvoiceContent] = useState('商品明细')
  const [selectedTitleId, setSelectedTitleId] = useState<number | null>(null)

  const handleInvoiceTypeChange = (type: string) => {
    setInvoiceType(type)
  }

  const handleClick = () => {
    // 模拟后端返回数据1
    setModalType(2)
    setShowTypeModal(true)
  }

  const handleCloseTypeModal = () => {
    setShowTypeModal(false)
    setModalType(null)
  }

  const handleNoticeClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowNoticeModal(true)
  }

  const handleCloseNoticeModal = () => {
    setShowNoticeModal(false)
  }

  const handleSaveInvoiceType = (data: { invoiceType: string }) => {
    setInvoiceType(data.invoiceType)
  }

  const handleNextStep = () => {
    if (invoiceType === '专用发票') {
      // 验证所有必填字段
      const newErrors: { [key: string]: string } = {}

      // 验证公司信息
      if (!companyName) {
        newErrors.companyName = '请输入单位名称'
      }
      if (!taxId) {
        newErrors.taxId = '请输入纳税人识别号'
      }
      if (!address) {
        newErrors.address = '请输入注册地址'
      }
      if (!companyPhone) {
        newErrors.companyPhone = '请输入注册电话'
      }
      if (!bankName) {
        newErrors.bankName = '请输入开户银行'
      }
      if (!bankAccount) {
        newErrors.bankAccount = '请输入银行账户'
      }

      // 如果有错误，更新错误状态并返回
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors)
        return
      }
    }

    // 所有验证通过，进入下一步
    setSpecialInvoiceStep(2)
  }

  const handleSubmit = () => {
    if (invoiceType === '专用发票') {
      // 验证所有必填字段
      const newErrors: { [key: string]: string } = {}

      // 验证收票人信息
      if (!personName) {
        newErrors.personName = '请输入收票人姓名'
      }
      if (!phone) {
        newErrors.phone = '请输入手机号'
      }
      if (!region) {
        newErrors.region = '请输入地区'
      }

      // 如果有错误，更新错误状态并返回
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors)
        return
      }
    }

    // 所有验证通过，提交表单
    console.log('提交表单', {
      invoiceType,
      companyName,
      taxId,
      address,
      companyPhone,
      bankName,
      bankAccount,
      email,
      personName,
      phone,
      region,
    })

    // 关闭弹窗
    setModalType(null)
    setShowTypeModal(false)
  }

  const renderModal = () => {
    switch (modalType) {
      case 1:
        return <InvoiceTypeModal isOpen={showTypeModal} onClose={handleCloseTypeModal} onSave={handleSaveInvoiceType} />
      case 2:
        return (
          <Modal isOpen={showTypeModal} onClose={handleCloseTypeModal} title="类型2的弹窗" width={600} height={700}>
            <div className="form-item">
              <label>
                <span className="required"></span> 发票类型
              </label>
              <div className="radio-group" style={{ flexGrow: 1 }}>
                <div
                  className={`radio-button ${invoiceType === '纸质普票' ? 'active' : ''}`}
                  onClick={() => handleInvoiceTypeChange('纸质普票')}
                >
                  纸质普票
                </div>
                <div
                  className={`radio-button ${invoiceType === '专用发票' ? 'active' : ''}`}
                  onClick={() => handleInvoiceTypeChange('专用发票')}
                >
                  专用发票
                </div>
              </div>
            </div>
            {invoiceType === '专用发票' && (
              <SpecialInvoiceContent
                specialInvoiceStep={specialInvoiceStep}
                setSpecialInvoiceStep={setSpecialInvoiceStep}
                companyName={companyName}
                setCompanyName={setCompanyName}
                taxId={taxId}
                setTaxId={setTaxId}
                address={address}
                setAddress={setAddress}
                companyPhone={companyPhone}
                setCompanyPhone={setCompanyPhone}
                bankName={bankName}
                setBankName={setBankName}
                bankAccount={bankAccount}
                setBankAccount={setBankAccount}
                email={email}
                setEmail={setEmail}
                personName={personName}
                setPersonName={setPersonName}
                phone={phone}
                setPhone={setPhone}
                region={region}
                setRegion={setRegion}
                errors={errors}
                setErrors={setErrors}
                handleNextStep={handleNextStep}
                handleSubmit={handleSubmit}
              />
            )}
            {invoiceType === '纸质普票' && (
              <>
                <div className="form-item">
                  <label>
                    <span className="required">*</span> 发票抬头
                  </label>
                  <div className="radio-group" style={{ flexGrow: 1 }}>
                    <div
                      className={`radio-button ${invoiceTitle === '个人' ? 'active' : ''}`}
                      onClick={() => setInvoiceTitle('个人')}
                    >
                      个人
                    </div>
                    <div
                      className={`radio-button ${invoiceTitle === '单位' ? 'active' : ''}`}
                      onClick={() => setInvoiceTitle('单位')}
                    >
                      单位
                    </div>
                  </div>
                </div>
                {invoiceTitle === '单位' && (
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
                    <div className="form-item">
                      <label>更多选填项</label>
                      <div className="input-wrapper">
                        <input
                          type="text"
                          placeholder="输入单位地址、电话、开户银行及账号"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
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
                          onBlur={() => {
                            if (!phone) {
                              setErrors((prev) => ({ ...prev, phone: '请输入手机号' }))
                            } else if (!/^1\d{10}$/.test(phone)) {
                              setErrors((prev) => ({ ...prev, phone: '请输入正确的11位手机号' }))
                            } else {
                              setErrors((prev) => {
                                const newErrors = { ...prev }
                                delete newErrors.phone
                                return newErrors
                              })
                            }
                          }}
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
                    <div className="modal-footer">
                      <button className="btn-default" onClick={() => setModalType(null)}>
                        取消
                      </button>
                      <button
                        className="btn-primary"
                        onClick={() => {
                          // 验证必填字段
                          const newErrors: { [key: string]: string } = {}

                          // 验证单位名称
                          if (!companyName) {
                            newErrors.companyName = '请输入单位名称'
                          }

                          // 验证纳税人识别号
                          if (!taxId) {
                            newErrors.taxId = '请输入纳税人识别号'
                          } else if (!/^[A-Za-z0-9]{15,20}$/.test(taxId)) {
                            newErrors.taxId = '请输入正确的纳税人识别号'
                          }

                          // 验证收票人手机
                          if (!phone) {
                            newErrors.phone = '请输入手机号'
                          } else if (!/^1\d{10}$/.test(phone)) {
                            newErrors.phone = '请输入正确的11位手机号'
                          }

                          // 如果有错误，更新错误状态并返回
                          if (Object.keys(newErrors).length > 0) {
                            setErrors(newErrors)
                            return
                          }

                          // 输出用户选择和填写的内容到控制台
                          console.log('发票信息：', {
                            invoiceType: invoiceType,
                            invoiceTitle: invoiceTitle,
                            companyName: companyName,
                            taxId: taxId,
                            address: address,
                            invoiceContent: invoiceContent,
                            phone: phone,
                            email: email,
                          })

                          // 所有验证通过，保存并关闭弹窗
                          setModalType(null)
                        }}
                      >
                        保存
                      </button>
                    </div>
                  </>
                )}
                {invoiceTitle === '个人' && (
                  <>
                    <div style={{ display: 'flex', width: '90%', height: '40%' }}>
                      <div style={{ width: '42%', marginTop: '2%' }}>
                        <div className="form-item">
                          <label>历史抬头</label>
                        </div>
                      </div>
                      <div style={{ width: '100%', height: '100%', margin: '0 auto', overflowY: 'auto' }}>
                        <div className="form-item">
                          <div className="input-wrapper">
                            {historyTitles.map((title) => (
                              <input
                                key={title.id}
                                style={{
                                  margin: '5px 0px',
                                  backgroundColor: selectedTitleId === title.id ? '#f5f5f5' : 'white',
                                  border: selectedTitleId === title.id ? '1px solid #f23030' : '1px solid #d9d9d9',
                                }}
                                type="text"
                                value={title.name}
                                readOnly
                                onClick={() => {
                                  setPersonName(title.name)
                                  setSelectedTitleId(title.id)
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-item" style={{ marginTop: '24px' }}>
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
                    <div className="modal-footer">
                      <button className="btn-default" onClick={() => setModalType(null)}>
                        取消
                      </button>
                      <button
                        className="btn-primary"
                        onClick={() => {
                          // 这里添加保存逻辑
                          setModalType(null)
                        }}
                      >
                        保存
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </Modal>
        )
      case 3:
        return (
          <Modal isOpen={showTypeModal} onClose={handleCloseTypeModal} title="类型3的弹窗" width={600} height={400}>
            <div style={{ padding: '24px' }}>
              <div style={{ fontSize: '16px', color: '#333' }}>类型3的弹窗内容</div>
            </div>
          </Modal>
        )
      default:
        return null
    }
  }

  return (
    <>
      <div className="invoice-info-button">
        <div className="invoice-info-content">
          <div className="invoice-info-title">发票信息</div>
          <div className="invoice-info-notice" onClick={handleNoticeClick}>
            开票须知
            <img src={rightArrow} alt="right arrow" className="notice-arrow" />
          </div>
        </div>
        <div className="invoice-info-details">
          <div className="invoice-type">{invoiceType === '电子普通发票' ? '电子发票' : '专用发票'}</div>
          <div className="invoice-edit" onClick={handleClick}>
            修改发票类型 {'>'}
          </div>
        </div>
      </div>

      {renderModal()}

      <InvoiceNoticeModal isOpen={showNoticeModal} onClose={handleCloseNoticeModal} />
    </>
  )
}

export default InvoiceModal
