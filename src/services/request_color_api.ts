import axios from 'axios'
import Cookie from 'js-cookie'
import type { AxiosRequestConfig } from 'axios'
import type { ExtraColorApiParams, ColorApiParams } from '@app/typings/color_api'

const _axios = axios.create({
  baseURL: import.meta.env.VITE_ColorApiOrigin,
  timeout: 3e3,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
})

_axios.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

_axios.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response) {
      // 服务器返回了状态码，但不是 2xx
      console.error(`Server responded with status code ${error.response.status}:`, error.response.data)
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      console.error('No response received:', error.request)
    } else {
      // 发生了一些其他错误
      console.error('Error occurred during request:', error.message)
    }
    return Promise.reject(error)
  },
)

type AvailableMethods = 'get' | 'post'

interface RequestConfig<D = Record<string, any>> extends AxiosRequestConfig<D> {
  method?: AvailableMethods
  params?: ExtraColorApiParams
  data?: D // color网关的body参数写这里
  __encrypt?: boolean
}

function validateMethod(method?: string): method is AvailableMethods {
  return ['get', 'post'].includes((method || '').toLowerCase())
}

export default async function request_color_api(config: RequestConfig) {
  const { method, params, __encrypt, data } = config
  config.url = config.url ?? '/api'
  config.params = getColorParams(params) as ColorApiParams

  if (!validateMethod(method)) {
    config.method = 'get'
  } else {
    config.method = method.toLowerCase() as AvailableMethods
  }

  if (__encrypt) {
    await buildSignParams(config)
      .then((signParams) => {
        config.params = {
          ...config.params,
          ...signParams,
        } as ColorApiParams
        config.method = 'get'
      })
      .catch((error) => {
        // TODO: 前端监控
        console.error('buildSignParams error', error)
      })
  }

  if (data && typeof data === 'object') {
    if (config.method === 'post') {
      config.data = { body: JSON.stringify(data) }
    } else {
      config.params = {
        ...config.params,
        body: encodeURIComponent(JSON.stringify(data)),
      }
    }
  } else {
    config.data = void 0
  }

  return _axios(config)
}

function getColorParams(extraParams?: ExtraColorApiParams) {
  return {
    appid: 'trade-jd-com-v5',
    client: 'pc',
    clientVersion: '1.0.0',
    uuid: Cookie.get('__jda') || '',
    loginType: '3',
    t: +new Date(),
    ...extraParams,
  }
}

function getJsTokenAsync() {
  const { promise, resolve, reject } = Promise.withResolvers<{ jsToken: string; fp: string }>()
  if (window.getJsToken) {
    window.getJsToken(resolve, 200)
  } else {
    reject(new Error('getJsToken is not defined'))
  }
  return promise
}

async function buildSignParams(config: RequestConfig) {
  const { params, data } = config
  const { appid, functionId, client, clientVersion, t } = params as ColorApiParams
  const wantParams: Partial<ColorApiParams> = { appid, functionId, client, clientVersion, t }
  if (data) {
    wantParams.body = window.SHA256(JSON.stringify(data))
  }
  const { h5st } = await window.PSign.sign(wantParams)
  const { jsToken } = await getJsTokenAsync()
  return { 'x-api-eid-token': jsToken, h5st }
}
