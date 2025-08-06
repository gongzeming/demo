declare module '*.png'
declare module '*.gif'
declare module '*.jpg'
declare module '*.jpeg'
declare module '*.svg'
declare module '*.css'
declare module '*.less'
declare module '*.scss'
declare module '*.sass'
declare module '*.styl'
declare module 'js-cookie'
declare module 'react-transition-group'
declare module 'jsonp'
declare namespace NodeJS {
  interface ProcessEnv {
    TARO_ENV: 'weapp' | 'swan' | 'alipay' | 'h5' | 'rn' | 'tt' | 'quickapp' | 'qq' | 'jd'
  }
}
declare module '*.config.js' {
  const config: any
  export default config
}
declare const jmfe: {
  jsagentReport(a: any, b: any, c: any, d: any): any
  JSAGENT_EXCEPTION_TYPE: any
}

interface Window {
  webkit?: any
  ParamsSign?: any
  PSign: any
  jmfe?: any
  SHA256?: any
  getJsToken?: any
  log?: any
  expLogJSON?: any
  dra?: any
  EventEmitterPcItem?: any
  searchMainConfig?: any
  pageConfig?: any
  itemEventBus?: any
  area: Function
  jQuery: Function
}
