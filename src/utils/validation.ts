export const validatePhone = (value: string) => {
  if (!value) {
    return '请输入手机号'
  } else if (!/^1\d{10}$/.test(value)) {
    return '请输入正确的11位手机号'
  }
  return ''
}

export const validateTaxId = (value: string) => {
  if (!value) {
    return '请输入纳税人识别号'
  } else if (!/^[A-Za-z0-9]{15,20}$/.test(value)) {
    return '请输入正确的纳税人识别号'
  }
  return ''
}

export const validateCompanyPhone = (value: string) => {
  if (!value) {
    return '请输入注册电话'
  } else if (!/^(\d{7,12}|1\d{10})$/.test(value)) {
    return '请输入正确的电话号码'
  }
  return ''
}

export const validateBankAccount = (value: string) => {
  if (!value) {
    return '请输入银行账户'
  } else if (!/^\d{16,19}$/.test(value)) {
    return '请输入正确的银行账号'
  }
  return ''
}

export const validateCompanyName = (value: string) => {
  if (!value) {
    return '请输入单位名称'
  }
  return ''
}

export const validateAddress = (value: string) => {
  if (!value) {
    return '请输入注册地址'
  }
  return ''
}

export const validateBankName = (value: string) => {
  if (!value) {
    return '请输入开户银行'
  }
  return ''
}

export const validatePersonName = (value: string) => {
  if (!value) {
    return '请输入收票人姓名'
  }
  return ''
}

export const validateRegion = (value: string) => {
  if (!value) {
    return '请输入收票人地区'
  }
  return ''
}
