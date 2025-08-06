import { createRoot } from 'react-dom/client'
import InvoiceSelector from './components/Invoice/InvoiceModal/index'

// const TestCode: FC = () => {
//   const divRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     window.area(window.jQuery(divRef.current), {
//       topClassName: 'jd-cart', // 给组件添加class
//       hasOversea: true,
//       scopeLevel: 4,
//       showLoading: true,
//       initArea: '1-72-0-0.123',
//       hasCommonAreas: true,
//       cookieOpts: { path: '/', domain: 'jd.com', expires: 30 },
//       onReady: function (...args: any[]) {
//         console.log(args)
//       },
//       onChange: function (...args: any[]) {
//         console.log(args)
//       },
//       onTabClick: function (...args: any[]) {
//         console.log(args)
//       },
//     })
//   }, [])

//   return (
//     <div id="area-2024" ref={divRef}>
//       test code
//     </div>
//   )
// }

// createRoot(document.getElementById('root')!).render(<TestCode />)s
createRoot(document.getElementById('root')!).render(<InvoiceSelector />)
