import { FC, useState } from 'react'
import rightArrow from '../../../assets/icons/Bell.png'
import Modal from '../Modal'
import './style.css'

interface InvoiceTypeModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: {
    invoiceType: string
    invoiceTitle: string
    personName: string
    phone: string
    email: string
    invoiceContent: string
    companyName: string
    taxId: string
    address: string
    companyPhone: string
    bankName: string
    bankAccount: string
  }) => void
}

const InvoiceTypeModal: FC<InvoiceTypeModalProps> = ({ isOpen, onClose, onSave }) => {
  const [invoiceType, setInvoiceType] = useState('电子普通发票')
  const [invoiceTitle, setInvoiceTitle] = useState('个人')
  const [invoiceContent, setInvoiceContent] = useState('商品明细')
  const [personName, setPersonName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [region, setRegion] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [taxId, setTaxId] = useState('')
  const [address, setAddress] = useState('')
  const [companyPhone, setCompanyPhone] = useState('')
  const [bankName, setBankName] = useState('')
  const [bankAccount, setBankAccount] = useState('')
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [specialInvoiceStep, setSpecialInvoiceStep] = useState(1)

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
      setErrors((prev) => ({ ...prev, phone: phoneError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.phone
        return newErrors
      })
    }
  }

  const handleTaxIdBlur = () => {
    const taxIdError = validateTaxId(taxId)
    if (taxIdError) {
      setErrors((prev) => ({ ...prev, taxId: taxIdError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.taxId
        return newErrors
      })
    }
  }

  const handleCompanyPhoneBlur = () => {
    const companyPhoneError = validateCompanyPhone(companyPhone)
    if (companyPhoneError) {
      setErrors((prev) => ({ ...prev, companyPhone: companyPhoneError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.companyPhone
        return newErrors
      })
    }
  }

  const handleBankAccountBlur = () => {
    const bankAccountError = validateBankAccount(bankAccount)
    if (bankAccountError) {
      setErrors((prev) => ({ ...prev, bankAccount: bankAccountError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.bankAccount
        return newErrors
      })
    }
  }

  const handleCompanyNameBlur = () => {
    const companyNameError = validateCompanyName(companyName)
    if (companyNameError) {
      setErrors((prev) => ({ ...prev, companyName: companyNameError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.companyName
        return newErrors
      })
    }
  }

  const handleAddressBlur = () => {
    const addressError = validateAddress(address)
    if (addressError) {
      setErrors((prev) => ({ ...prev, address: addressError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.address
        return newErrors
      })
    }
  }

  const handleBankNameBlur = () => {
    const bankNameError = validateBankName(bankName)
    if (bankNameError) {
      setErrors((prev) => ({ ...prev, bankName: bankNameError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.bankName
        return newErrors
      })
    }
  }

  const handlePersonNameBlur = () => {
    const personNameError = validatePersonName(personName)
    if (personNameError) {
      setErrors((prev) => ({ ...prev, personName: personNameError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.personName
        return newErrors
      })
    }
  }

  const handleRegionBlur = () => {
    const regionError = validateRegion(region)
    if (regionError) {
      setErrors((prev) => ({ ...prev, region: regionError }))
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.region
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    if (invoiceType === '专用发票') {
      if (specialInvoiceStep === 1) {
        const companyNameError = validateCompanyName(companyName)
        const taxIdError = validateTaxId(taxId)
        const addressError = validateAddress(address)
        const companyPhoneError = validateCompanyPhone(companyPhone)
        const bankNameError = validateBankName(bankName)
        const bankAccountError = validateBankAccount(bankAccount)

        if (companyNameError) newErrors.companyName = companyNameError
        if (taxIdError) newErrors.taxId = taxIdError
        if (addressError) newErrors.address = addressError
        if (companyPhoneError) newErrors.companyPhone = companyPhoneError
        if (bankNameError) newErrors.bankName = bankNameError
        if (bankAccountError) newErrors.bankAccount = bankAccountError
      } else {
        const personNameError = validatePersonName(personName)
        const phoneError = validatePhone(phone)
        const regionError = validateRegion(region)

        if (personNameError) newErrors.personName = personNameError
        if (phoneError) newErrors.phone = phoneError
        if (regionError) newErrors.region = regionError
      }
    } else {
      const phoneError = validatePhone(phone)
      if (phoneError) {
        newErrors.phone = phoneError
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (invoiceType === '电子普通发票') {
      const phoneError = validatePhone(phone)
      if (phoneError) {
        setErrors((prev) => ({ ...prev, phone: phoneError }))
        return
      }
    } else if (invoiceType === '专用发票') {
      if (!validateForm()) {
        return
      }
    }

    const saveData = {
      invoiceType,
      invoiceTitle,
      personName,
      phone,
      email,
      invoiceContent,
      companyName,
      taxId,
      address,
      companyPhone,
      bankName,
      bankAccount,
    }

    console.log('电子普通发票信息：', {
      // 发票类型: saveData.invoiceType,
      // 发票抬头: saveData.invoiceTitle,
      // 个人名称: saveData.personName || '未填写',
      // 收票人手机: saveData.phone,
      // 收票人邮箱: saveData.email || '未填写',
      // 发票内容: saveData.invoiceContent,
      // 单位名称: saveData.companyName || '未填写',
      // 纳税人识别号: saveData.taxId || '未填写',
      // 地址: saveData.address || '未填写',
      // 注册电话: saveData.companyPhone || '未填写',
      // 开户银行: saveData.bankName || '未填写',
      // 银行账户: saveData.bankAccount || '未填写'
      selectedInvoiceType: saveData.invoiceType, //必填  发票类型 1，纸质发票，2、专用发票，3，电子普通发票 22、电子增值发票
      norCompanyName: '', //条件必填 普票抬头：单位名称
      norPersonalName: '', //必填 普票抬头：个人名称 默认给个人
      norCode: '', //非必填 纳税人标识号(普票)
      norRegAddr: '', //非必填 注册地址（普票）
      norRegPhone: '', //非必填 注册电话（普票）
      norRegBank: '', //非必填 注册银行（普票）
      norRegBankAccount: '', //非必填 注册银行帐号（普票）
      electroCompanyName: saveData.companyName, //条件必填 电子发票名称单位
      electroPersonalName: saveData.personName, //必填|| 默认值个人|| 电子发票名称个人
      eleCode: saveData.taxId, //非必填  纳税人标识号(电票)
      eleRegAddr: saveData.address, //非必填  注册地址(电票)
      eleRegPhone: saveData.companyPhone, //非必填  注册电话(电票)
      eleRegBank: saveData.bankName, //非必填  注册银行(电票)
      eleRegBankAccount: saveData.bankAccount, //非必填  注册银行帐号(电票)
      vatCompanyName: '', //必填 增值发票单位名称
      vatCode: '', //必填 纳税人标识号(增票)
      vatRegAddr: '', //必填 注册地址(增票)
      vatRegPhone: '', //必填 注册电话(增票)
      vatRegBank: '', //必填 注册银行(增票)
      vatRegBankAccount: '', // 注册银行帐号(增票)
      vatEmail: '', //非必填 电子增票邮箱（选填）
      invoicePutType: '', // 开票方式(随货开票、邮寄到其它地址、集中开票) TODO 待确认字段值
      selectInvoiceTitle: saveData.invoiceType, //必填 用户选择的发票类型：4个人，5单位
      selectBookInvoiceContent: '', // 用户选择的图书发票内容
      selectNormalInvoiceContent: '', // 用户选择的普通商品的发票内容
      hasCommon: true, // 是否含有普通商品
      hasBook: false, // 是否含有图书
      consigneeName: saveData.personName, //必填 收票人的姓名
      consigneePhone: saveData.phone, //必填 联系人电话
      consigneeAddress: '', //必填 联系人详细地址
      consigneeProvince: '', //必填 联系人所在省份
      consigneeProvinceId: '', //必填 联系人所在省份ID
      consigneeCity: '', //必填 联系人所在城市
      consigneeCityId: '', //必填 联系人所在城市ID
      consigneeCounty: '', //必填 联系人所在县(3级地址)
      consigneeCountyId: '', //必填 联系人所在县(3级地址)ID
      consigneeTown: '', //必填 联系人所在镇（四级地址）
      consigneeTownId: '', //必填 联系人所在镇（四级地址）ID
      sendSeparate: '', //条件必填 是否单独寄送发票
      selectElectroTitle: saveData.invoiceTitle, // 电子发票抬头 4个人，5单位
      electroInvoiceEmail: saveData.email, // 电子发票邮箱
      electroInvoicePhone: saveData.phone, //必填 电子发票手机 （收货人手机）
      saveInvoiceFlag: 1, // 普通发票给1 其他发票给0
      invoiceSeparateSwitch: 'int', // 货票分离开关值 0:全部关闭，1：礼品购流程开启，2：全部开启
      groupShoppingStr: 'List<string>', // 商品UUID集合
      venderType: 'String', // 后端值：Self ,"POP"
    })

    onSave(saveData)
    onClose()
  }

  const handleInvoiceTypeChange = (type: string) => {
    setInvoiceType(type)
    if (type === '专用发票') {
      setInvoiceTitle('单位')
      setSpecialInvoiceStep(1)
    } else {
      setInvoiceTitle('个人')
    }
  }

  const handleSpecialInvoiceNext = () => {
    if (validateForm()) {
      setSpecialInvoiceStep(2)
    } else {
      handleCompanyNameBlur()
      handleTaxIdBlur()
      handleAddressBlur()
      handleCompanyPhoneBlur()
      handleBankNameBlur()
      handleBankAccountBlur()
    }
  }

  const renderInvoiceContent = () => {
    return (
      <div className="invoice-form">
        <div
          className="National-subsidy"
          style={{ display: invoiceType === '电子普通发票' ? '' : 'none', position: 'relative' }}
        >
          <div style={{ width: '14px', height: '14px' }}>
            <img src={rightArrow} alt="right arrow" />
          </div>
          <div style={{ width: '552px', height: 'auto' }}>
            {' '}
            <p>
              根据现行税收政策，部分公司提供数电票，数电（普通发票）法律效力与现有电子普通发票相同，发票详情须知
              <br />
              电子普通发票和纸质普通发票具备同等法律效力，可支持报销入账，订单完成后24小时内开具，京东自营全面启用电子普通发票，非京东自营发票由第三方商家实际开具。电子普通发票相关信息
              这里展示相关提示说明，格式都一致，样式可复用，文案是用线上的。规则说明链接色
            </p>
          </div>
        </div>
        <div className="form-item">
          <label>
            <span className="required"></span> 发票类型
          </label>
          <div className="radio-group" style={{ flexGrow: 1 }}>
            <div
              className={`radio-button ${invoiceType === '电子普通发票' ? 'active' : ''}`}
              onClick={() => handleInvoiceTypeChange('电子普通发票')}
            >
              电子普通发票
            </div>
            <div
              className={`radio-button ${invoiceType === '专用发票' ? 'active' : ''}`}
              onClick={() => handleInvoiceTypeChange('专用发票')}
            >
              专用发票
            </div>
          </div>
        </div>

        <div className={`invoice-content ${invoiceType === '电子普通发票' ? 'active' : ''}`}>
          <div className="form-item">
            <label> 发票抬头</label>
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

          {invoiceTitle === '个人' ? (
            <>
              <div className="form-item">
                <label>个人名称</label>
                <input
                  type="text"
                  placeholder="请输入个人或您的姓名"
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
                />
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
                <input
                  type="text"
                  placeholder="选填，用来接收数字点索和电子发票邮件"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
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
              <div className="invoice-note">发票内容将显示详细商品名称与价格信息</div>
            </>
          ) : (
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
                    onBlur={handlePhoneBlur}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <div className="error-message">{errors.phone}</div>}
                </div>
              </div>
              <div className="form-item">
                <label>收票人邮箱</label>
                <input
                  type="text"
                  placeholder="选填，用来接收数字点索和电子发票邮件"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </>
          )}
        </div>

        <div className={`invoice-content ${invoiceType === '专用发票' ? 'active' : ''}`}>
          <div className="form-item">
            <label>
              <span className="required">*</span> 开票方式
            </label>
            <div className="radio-group" style={{ flexGrow: 1 }}>
              <div className="radio-button active">订单完成后开票</div>
            </div>
          </div>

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

          {specialInvoiceStep === 1 ? (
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
                  <span className="required">*</span> 注册地址
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    placeholder="请填写"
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
                    placeholder="请填写"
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
                    placeholder="请填写"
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
                    placeholder="请填写"
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    onBlur={handleBankAccountBlur}
                    className={errors.bankAccount ? 'error' : ''}
                  />
                  {errors.bankAccount && <div className="error-message">{errors.bankAccount}</div>}
                </div>
              </div>

              <div className="form-item">
                <label>收票人邮箱</label>
                <input
                  type="text"
                  placeholder="选填，用来接收数字点索和电子发票邮件"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <div className="form-item">
                <label>
                  <span className="required">*</span> 收票人姓名
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    placeholder="请填写"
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
                  <span className="required">*</span> 收票人手机
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    placeholder="请填写"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={handlePhoneBlur}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <div className="error-message">{errors.phone}</div>}
                </div>
              </div>

              <div className="form-item">
                <label>
                  <span className="required">*</span> 收票人地区
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    placeholder="请填写"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    onBlur={handleRegionBlur}
                    className={errors.region ? 'error' : ''}
                  />
                  {errors.region && <div className="error-message">{errors.region}</div>}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-default" onClick={onClose}>
            取消
          </button>
          {invoiceType === '电子普通发票' ? (
            <button className="btn-primary" onClick={handleSave}>
              保存
            </button>
          ) : specialInvoiceStep === 1 ? (
            <button className="btn-primary" onClick={handleSpecialInvoiceNext}>
              下一步
            </button>
          ) : (
            <button className="btn-primary" onClick={handleSave}>
              保存
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="开具发票"
      width={624}
      height={invoiceType === '专用发票' ? 710 : 700} //514电子普通发票 578国补场景
    >
      {renderInvoiceContent()}
    </Modal>
  )
}

export default InvoiceTypeModal
